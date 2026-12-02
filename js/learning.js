
/* =====================================================
   ECO SORT AI - LIEN KET DU LIEU HOC TAP
   EcoScan -> EcoImpact -> EcoSolution
   ===================================================== */

(() => {

    const E = ECO;

    const { $, item, esc, data } = E;


    // =================================================
    // 1. TRANG THAI DUNG CHUNG
    // =================================================

    let scanContext = null;

    let activeId = 'unknown';

    let syncing = false;


    const groupNames = {

        food: 'Chất thải thực phẩm',

        plastic: 'Rác nhựa',

        paper: 'Giấy và Bìa carton',

        metal: 'Kim loại và Thủy tinh',

        other: 'Rác thải nguy hại và Rác khó tái chế khác'
    };


    // =================================================
    // 2. TAO BANG THONG BAO LIEN KET
    // =================================================

    function createStatus(id, anchorId) {

        let node = $(id);

        if (!node) {

            node = document.createElement('div');

            node.id = id;

            node.className = 'notice';

            node.setAttribute(
                'aria-live',
                'polite'
            );

            $(anchorId).insertAdjacentElement(
                'beforebegin',
                node
            );
        }

        return node;
    }


    const impactStatus = createStatus(
        'impact-sync-status',
        'impact-profile'
    );

    const solutionStatus = createStatus(
        'solution-sync-status',
        'solution-context'
    );


    function renderStatus() {

        const x = item(activeId);

        let html = '';

        if (activeId === 'unknown') {

            html = `
                <strong>Chưa có mẫu nghiên cứu</strong>

                <p>
                    Nhận diện ảnh từ EcoScan
                    hoặc chọn một vật dụng để khám phá.
                </p>
            `;

        } else if (scanContext) {

            const sameItem =
                scanContext.id === activeId;

            const source = scanContext.ai
                ? 'Kết quả nhận diện AI'
                : 'Lựa chọn từ EcoScan';

            const score = scanContext.ai
                ? ' – ' + E.fmt(
                    scanContext.score * 100,
                    1
                ) + '%'
                : '';

            html = `

                <strong>
                    🔗 Đã liên kết với EcoScan
                </strong>

                <p>
                    ${esc(source + score)}:
                    ${esc(scanContext.name)}
                </p>

                <p>
                    <strong>Nhóm đang nghiên cứu:</strong>
                    ${esc(groupNames[x.group])}
                </p>

                <p>
                    <strong>Đối tượng khám phá:</strong>
                    ${esc(x.name)}
                </p>

                <p class="hint">

                    ${
                        scanContext.confirmed
                        ? 'Kết quả EcoScan đã được người dùng xác nhận.'
                        : 'Kết quả EcoScan chưa được xác nhận. Nội dung chỉ phục vụ khám phá.'
                    }

                    ${
                        !sameItem
                        ? ' Đang sử dụng vật dụng minh họa thuộc cùng nhóm, không phải nhận diện trực tiếp vật dụng này.'
                        : ''
                    }

                </p>
            `;

        } else {

            html = `

                <strong>
                    Khám phá thủ công
                </strong>

                <p>
                    Đối tượng đang nghiên cứu:
                    ${esc(x.name)}
                </p>
            `;
        }

        impactStatus.innerHTML = html;

        solutionStatus.innerHTML = html;
    }


    // =================================================
    // 3. DONG BO DANH SACH VAT DUNG
    // =================================================

    function refreshOptions(id) {

        let available = data.items;

        // Neu co ket qua tu EcoScan,
        // chi hien thi vat dung cung nhom.

        if (scanContext) {

            available = data.items.filter(x =>

                x.group === scanContext.group &&

                x.id !== 'unknown'
            );
        }

        E.options(
            'decomp-item',
            available,
            id
        );

        E.options(
            'solution-item',
            available,
            id
        );
    }


    // =================================================
    // 4. MODULE 2 - TAC DONG MOI TRUONG
    // =================================================

    function renderImpact() {

        const x = item(activeId);

        if (x.id === 'unknown') {

            $('impact-profile').innerHTML = `

                <h3>Chưa xác định chất thải</h3>

                <p>
                    Hãy nhận diện hoặc lựa chọn
                    vật dụng trước khi tìm hiểu
                    tác động môi trường.
                </p>
            `;

            return;
        }

        $('impact-profile').innerHTML = `

            <h3>${esc(x.name)}</h3>

            <p>
                <strong>Nhóm chất thải:</strong>
                ${esc(groupNames[x.group])}
            </p>

            <p>${esc(x.risk)}</p>

            <p>
                <strong>Mốc tham khảo:</strong>
                ${esc(x.time)}
            </p>

            ${E.sources(x.sources || [])}
        `;
    }


    // =================================================
    // 5. MOC THOI GIAN THEO NHOM CHAT THAI
    // =================================================

    function renderTimeline() {

        const x = item(activeId);

        if (x.id === 'unknown') {

            $('timeline').innerHTML = `

                <p class="hint">
                    Chọn một nhóm chất thải để xem
                    các mốc thời gian tham khảo.
                </p>
            `;

            return;
        }

        const related = data.items

            .filter(y =>

                y.group === x.group &&

                Number.isFinite(y.days) &&

                y.days > 0
            )

            .sort((a, b) => a.days - b.days);


        if (!related.length) {

            $('timeline').innerHTML = `

                <h3>${esc(groupNames[x.group])}</h3>

                <p>
                    Chưa có mốc thời gian định lượng
                    phù hợp trong cơ sở dữ liệu
                    cho nhóm chất thải này.
                </p>

                <p class="hint">
                    Không sử dụng một thời gian
                    phân hủy chung cho mọi vật liệu.
                </p>
            `;

            return;
        }

        $('timeline').innerHTML = `

            <h3>
                ${esc(groupNames[x.group])}
            </h3>

            ${E.bars(

                related.map(y => ({

                    label: y.name,

                    value: Math.log10(y.days),

                    text: String(y.time)
                        .split(' – ')[0]
                })),

                Math.log10(164362.5)
            )}

            <p class="hint">
                Các thanh sử dụng thang logarit
                của số ngày tham khảo.
                Đây là những ví dụ theo vật dụng,
                không phải thời gian phân hủy
                chính xác của toàn bộ nhóm.
            </p>

            ${E.sources(['noaaTable', 'noaa'])}
        `;
    }


    // =================================================
    // 6. DONG BO DUONG LAN TRUYEN O NHIEM
    // =================================================

    function syncPollution() {

        const x = item(activeId);

        const modes = {

            food: 'gas',

            plastic: 'plastic',

            paper: 'water',

            metal: 'water',

            other: 'hazard'
        };

        const select = $('pollution-select');

        if (!select) return;

        if (x.id !== 'unknown') {

            select.value = modes[x.group];

            select.dispatchEvent(
                new Event('change', {
                    bubbles: true
                })
            );
        }

        let note = $('pollution-sync-note');

        if (!note) {

            note = document.createElement('p');

            note.id = 'pollution-sync-note';

            note.className = 'hint';

            $('pollution-note').insertAdjacentElement(
                'afterend',
                note
            );
        }

        note.textContent = x.id === 'unknown'

            ? 'Mô hình đường lan truyền ô nhiễm phục vụ khám phá chung.'

            : 'Hướng khám phá ban đầu theo nhóm ' +
              groupNames[x.group] +
              '. Đây là cơ chế minh họa, không khẳng định mọi vật dụng trong nhóm đều gây ra tác động này.';
    }


    // =================================================
    // 7. MODULE 3 - TRO LY GIAI PHAP XANH
    // =================================================

    function renderSolution() {

        const x = item(activeId);

        const result = $('solution-context');

        if (x.id === 'unknown') {

            result.className = 'notice';

            result.innerHTML = `

                <h3>Chưa có đối tượng nghiên cứu</h3>

                <p>
                    Hãy nhận diện chất thải bằng
                    EcoScan hoặc chọn một vật dụng
                    để khám phá giải pháp xanh.
                </p>
            `;

            return;
        }


        // Chi su dung thong tin da xac nhan
        // khi dung doi tuong tu EcoScan.

        const context =

            scanContext?.id === x.id

            ? scanContext

            : null;


        const decision = E.decision(

            x,

            context?.confirmed
                ? context.condition
                : 'unknown',

            context?.confirmed
                ? context.accept
                : 'unknown'
        );


        result.className =
            'result ' + decision.tone;


        if (E.solutionAdviceHTML) {

            result.innerHTML =
                E.solutionAdviceHTML(

                    x,

                    context,

                    decision
                );

        } else {

            result.innerHTML = `

                <h3>${esc(x.name)}</h3>

                <p>${esc(x.action)}</p>

                ${E.sources(x.sources || [])}
            `;
        }
    }


    // =================================================
    // 8. GOI Y DAY CHUYEN TAI CHE
    // =================================================

    function syncFactory() {

        const x = item(activeId);

        const select = $('factory-type');

        if (!select) return;

        let target = null;

        let message = '';


        if (x.group === 'plastic') {

            target = 'plastic';

            message =
                'Gợi ý khám phá dây chuyền tái chế nhựa.';

        } else if (x.group === 'paper') {

            target = 'paper';

            message =
                'Gợi ý khám phá dây chuyền thu hồi giấy và carton. ' +
                'Bao bì nhiều lớp có thể cần công nghệ riêng.';

        } else if (x.id === 'glass') {

            target = 'glass';

            message =
                'Gợi ý khám phá dây chuyền tái chế thủy tinh.';

        } else if (x.group === 'metal') {

            target = 'metal';

            message = x.id === 'group_metal'

                ? 'Nhóm này gồm kim loại và thủy tinh. Em có thể khám phá cả hai dây chuyền.'

                : 'Gợi ý khám phá dây chuyền tái chế kim loại.';

        } else if (x.group === 'food') {

            message =
                'Với chất thải thực phẩm phù hợp, ' +
                'em có thể khám phá Phòng thí nghiệm ủ phân hữu cơ. ' +
                'Nhà máy tái chế là hoạt động bổ sung.';

        } else {

            message =
                'Không mặc định chất thải nguy hại ' +
                'được xử lý bằng dây chuyền tái chế thông thường. ' +
                'Hoạt động nhà máy chỉ phục vụ học tập.';
        }


        if (x.id === 'unknown') {

            target = null;

            message =
                'Chọn dây chuyền để khám phá công nghệ tái chế.';
        }


        if (
            target &&
            [...select.options].some(
                option => option.value === target
            )
        ) {

            select.value = target;

            select.dispatchEvent(
                new Event('change', {
                    bubbles: true
                })
            );
        }


        let note = $('factory-sync-note');

        if (!note) {

            note = document.createElement('p');

            note.id = 'factory-sync-note';

            note.className = 'notice';

            $('factory-intro').insertAdjacentElement(
                'afterend',
                note
            );
        }

        note.textContent = message;
    }


    // =================================================
    // 9. CAP NHAT TOAN BO MODULE 2 VA 3
    // =================================================

    function syncAll(id, rebuild = false) {

        if (syncing) return;

        const x = item(id);

        const changed =
            activeId !== x.id;

        activeId = x.id;

        syncing = true;

        try {

            if (rebuild) {

                refreshOptions(activeId);
            }

            $('decomp-item').value =
                activeId;

            $('solution-item').value =
                activeId;


            // Khi doi vat dung,
            // dua thi nghiem ve giai doan ban dau.

            if (changed) {

                $('decomp-stage').value = 0;

                $('decomp-hypothesis').value = '';
            }


            // Kich hoat lai mo phong
            // va ho so khoa hoc Module 2.

            $('decomp-item').dispatchEvent(
                new Event('input', {
                    bubbles: true
                })
            );

            renderImpact();

            renderTimeline();

            renderSolution();

            renderStatus();


            // Goi y cac hoat dong theo nhom moi.

            if (changed || rebuild) {

                syncPollution();

                syncFactory();
            }

        } finally {

            syncing = false;
        }
    }


    // =================================================
    // 10. NHAN DU LIEU TU ECOSCAN
    // =================================================

    function syncFromScan() {

        const x = item(
            $('scan-item').value
        );

        const last = E.scan.getLast();

        const confirmed =
            $('scan-confirm').checked;

        // Neu AI chua dat nguong nhan dien,
        // chi dong bo sau khi nguoi dung xac nhan.

        if (
            last &&
            last.accepted === false &&
            !confirmed
        ) {

            scanContext = null;

            syncAll('unknown', true);

            syncButtons();

            return;
        }



        if (x.id === 'unknown') {

            scanContext = null;

        } else {

            scanContext = {

                id: x.id,

                name: x.name,

                group: x.group,

                condition:
                    $('scan-condition').value,

                accept:
                    $('scan-accept').value,

                polymer:
                    $('scan-polymer').value,

                confirmed,

                ai:
                    Boolean(
                        last &&
                        last.id === x.id
                    ),

                score:
                    last?.score || 0
            };
        }

        syncAll(x.id, true);

        syncButtons();
    }


    // =================================================
    // 11. CAC NUT DIEU HUONG
    // =================================================

    function syncButtons() {

        const ready =

            $('scan-confirm').checked &&

            $('scan-item').value !== 'unknown';

        $('scan-impact').disabled =
            !ready;

        $('scan-solution').disabled =
            !ready;
    }


    $('scan-impact').onclick = () => {

        syncFromScan();

        if (!$('scan-impact').disabled) {

            E.route('decomp');
        }
    };


    $('scan-solution').onclick = () => {

        syncFromScan();

        if (!$('scan-solution').disabled) {

            E.route('solutions');
        }
    };


    $('impact-solution').onclick = () => {

        E.route('solutions');
    };


    // =================================================
    // 12. THAY DOI VAT DUNG TAI MODULE 2 HOAC 3
    // =================================================

    function selectLearningItem(id) {

        if (syncing || id === activeId) return;

        const x = item(id);

        // Khong chuyen sang nhom khac
        // neu dang lien ket ket qua EcoScan.

        if (
            scanContext &&
            (
                x.group !== scanContext.group ||
                x.id === 'unknown'
            )
        ) {

            syncAll(activeId);

            return;
        }

        syncAll(x.id);
    }


    $('decomp-item').addEventListener(
        'input',
        event => {

            selectLearningItem(
                event.target.value
            );
        }
    );


    $('decomp-item').addEventListener(
        'change',
        event => {

            selectLearningItem(
                event.target.value
            );
        }
    );


    $('solution-item').addEventListener(
        'change',
        event => {

            selectLearningItem(
                event.target.value
            );
        }
    );


    // =================================================
    // 13. LANG NGHE KET QUA NHAN DIEN MOI
    // =================================================

    document.addEventListener(

        'eco:scan-updated',

        syncFromScan
    );


    // =================================================
    // 14. KHOI TAO
    // =================================================

    syncFromScan();

})();
