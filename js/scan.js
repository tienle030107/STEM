/* Nhận diện thật chỉ khi nạp thành công mô hình Teachable Machine. */
(() => {
    const E = ECO, { $, data, esc, item } = E;
    let model = null, image = null, stream = null, objectURL = null, last = null, imageVersion = 0;
    const profiles = window.ECO_SCAN_PROFILES;
    let queue = Promise.resolve(), loadingModel = false, predicting = false;
    
    // =================================================
    // KHAM PHA CAC NHOM CHAT THAI TIEM NANG
    // =================================================

    const candidateColors = {
        food: '#237a50',
        plastic: '#075c98',
        paper: '#a76a29',
        metal: '#536579',
        other: '#a34740'
    };


    function buildCandidates(predictions) {

        const candidates = new Map();

        for (const prediction of predictions) {

            if (prediction.probability < 0.20) {
                continue;
            }

            const mapped =
                profiles.resolve(prediction.className);

            if (!mapped || mapped === 'unknown') {
                continue;
            }

            const x = item(mapped);

            const groupId = 'group_' + x.group;

            const group = data.items.find(
                y => y.id === groupId
            );

            if (!group) continue;

            const existing =
                candidates.get(groupId);

            if (
                !existing ||
                prediction.probability > existing.score
            ) {

                candidates.set(groupId, {
                    id: groupId,
                    name: group.name,
                    group: group.group,
                    score: prediction.probability
                });
            }
        }

        return [...candidates.values()]

            .sort((a, b) => b.score - a.score)

            .slice(0, 3);
    }


    function candidateHTML() {

        if (
            !last ||
            last.accepted !== false ||
            !last.candidates?.length
        ) {
            return '';
        }

        const selected = $('scan-item').value;

        return `

            <section class="scan-candidates">

                <p class="eyebrow">
                    KHAM PHA CUNG AI
                </p>

                <h2>
                    Khám phá nhóm chất thải tiềm năng
                </h2>

                <p>
                    AI chưa đủ căn cứ để xác định
                    chính xác nhóm chất thải.
                    Hãy khám phá và so sánh kiến thức
                    của các nhóm bên dưới.
                </p>

                <div class="candidate-list">

                    ${last.candidates.map(c => `

                        <button
                            type="button"
                            class="candidate-card
                                ${selected === c.id
                                    ? 'active' : ''}"
                            data-candidate="${esc(c.id)}"
                            aria-pressed="${selected === c.id}"
                            style="--candidate-color:
                                ${candidateColors[c.group]}"
                        >

                            <div class="candidate-top">

                                <strong>
                                    ${esc(c.name)}
                                </strong>

                                <span class="candidate-score">
                                    ${E.fmt(c.score * 100, 1)}%
                                </span>

                            </div>

                            <div class="candidate-track">

                                <div
                                    class="candidate-fill"
                                    style="width:${c.score * 100}%"
                                ></div>

                            </div>

                            <small>
                                ${selected === c.id

                                    ? '✓ Đang xem kiến thức khoa học'

                                    : 'Khám phá kiến thức →'}
                            </small>

                        </button>

                    `).join('')}

                </div>

                <p class="candidate-note">
                    Các nhóm trên là những khả năng
                    dự đoán của AI, không khẳng định
                    ảnh chứa nhiều loại chất thải.
                    Điểm dự đoán không phải tỷ lệ
                    thành phần rác trong ảnh.
                </p>

                <p class="candidate-note">
                    Sau khi kiểm tra vật dụng,
                    hãy đánh dấu ô xác nhận phía trên
                    để tiếp tục sang EcoImpact
                    và EcoSolution.
                </p>

            </section>

        `;
    }


    // =================================================
    // CAP NHAT HO SO KHOA HOC
    // =================================================

    const refresh = () => {

        const x = item($('scan-item').value);

        if (x.id === 'unknown') {

            $('scan-confirm').checked = false;
        }

        const d = E.decision(
            x,
            $('scan-condition').value,
            $('scan-accept').value
        );

        $('scan-result').className =
            'result ' + d.tone;

        $('scan-result').innerHTML =

            candidateHTML() +

            profiles.render({

                x,

                decision: d,

                last,

                image,

                polymer: $('scan-polymer').value,

                confirmed: $('scan-confirm').checked
            });

        $('scan-save').disabled =
            !$('scan-confirm').checked ||
            x.id === 'unknown';

        document.dispatchEvent(
            new Event('eco:scan-updated')
        );
    };


    const resetDetails = () => {

        $('scan-polymer').value = 'unknown';

        $('scan-condition').value = 'unknown';

        $('scan-accept').value = 'unknown';
    };


    // =================================================
    // CHUYEN DOI GIUA CAC NHOM TIEM NANG
    // =================================================

    $('scan-result').addEventListener(
        'click',
        event => {

            const button = event.target.closest(
                '[data-candidate]'
            );

            if (!button) return;

            const id = button.dataset.candidate;

            if (
                !last?.candidates?.some(
                    c => c.id === id
                )
            ) {
                return;
            }

            if ($('scan-item').value === id) {
                return;
            }

            $('scan-item').value = id;

            resetDetails();

            $('scan-confirm').checked = false;

            $('ai-message').textContent =
                'Đang khám phá nhóm tiềm năng: ' +
                item(id).name +
                '. Cần kiểm tra và xác nhận.';

            refresh();

            $('scan-result').querySelector(
                `[data-candidate="${id}"]`
            )?.focus({
                preventScroll: true
            });
        }
    );


  
    const clearPrediction = () => {

        last = null;

        $('prediction-list').innerHTML = '';

        $('scan-confirm').checked = false;

        refresh();
    };


    const setImage = async (url) => {

        const version = ++imageVersion;

        image = null;

        $('predict').disabled = true;

        $('scan-item').value = 'unknown';

        resetDetails();

        clearPrediction();

        const im = new Image();

        im.alt = 'Ảnh vật dụng đang khảo sát';

        im.src = url;

        try {

            await im.decode();

            if (version !== imageVersion) {
                return;
            }

            image = im;

            $('scan-preview').replaceChildren(im);

            $('predict').disabled =
                !model || predicting;

            $('ai-message').textContent = model

                ? 'Ảnh đã sẵn sàng. Đang nhận diện...'

                : 'Ảnh đã tải. Nạp mô hình hoặc xác nhận thủ công.';

            refresh();

            if (model) {
                enqueuePrediction();
            }

        } catch (_) {

            E.toast(
                'Không đọc được ảnh. Hãy thử JPG hoặc PNG.'
            );
        }
    };



    const stopCamera = () => {
        stream?.getTracks().forEach(t => t.stop());
        stream = null;
        $('camera-video').srcObject = null;
        $('camera-video').hidden = true;
        $('camera-shot').hidden = true;
        $('camera-stop').hidden = true;
    };
    const sample = () => {
        ++imageVersion;
        image = null;
        if (objectURL) {
            URL.revokeObjectURL(objectURL);
            objectURL = null;
        }
        const x = item($('scan-sample').value);
        $('scan-item').value = x.id;
        resetDetails();
        $('scan-preview').innerHTML = `<div><div style="font-size:72px">${({
            plastic: '♻',
            paper: '▤',
            food: '❧',
            metal: '◈',
            other: '⚠'
        })[x.group]}</div><strong>${esc(x.name)}</strong><p>Mẫu học tập, không chạy AI</p></div>`;
        $('predict').disabled = true;
        $('ai-message').textContent = 'Mẫu học tập: nhãn đã biết, không phải kết quả AI.';
        clearPrediction();
    };
    const script = src => new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = resolve;
        s.onerror = () => reject(Error('Không tải được thư viện AI.'));
        document.head.append(s);
    });
    $('load-model').addEventListener('click', async () => {
        loadingModel = true;
        $('load-model').disabled = true;
        $('predict').disabled = true;
        model = null;
        clearPrediction();
        $('ai-message').textContent = 'Đang nạp mô hình...';
        $('model-status').textContent = '● Đang nạp AI';
        try {
            const url = new URL($('model-url').value.trim().replace(/\/?$/, '/'), location.href);
            if (!['http:', 'https:'].includes(url.protocol))
                throw Error('Dùng Live Server (http://localhost) để nạp mô hình.');
            if (!window.tf)
                await script('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
            if (!window.tmImage)
                await script('https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8.5/dist/teachablemachine-image.min.js');
            model = await tmImage.load(new URL('model.json', url).href, new URL('metadata.json', url).href);
            $('ai-message').textContent = 'Mô hình đã nạp. Tải ảnh hoặc chụp để tự động nhận diện.';
            $('model-status').textContent = '● AI đã nạp';
            $('predict').disabled = !image;
        }
        catch (e) {
            $('ai-message').textContent = 'Chưa nạp được mô hình: ' + e.message;
            $('model-status').textContent = '● Chưa nạp AI';
        }
        finally {
            loadingModel = false;
            $('load-model').disabled = false;
            if (model && image) enqueuePrediction();
        }
    });
    function enqueuePrediction() {
        const requestedVersion = imageVersion, requestedModel = model;
        if (!requestedModel || !image) return;
        queue = queue.catch(() => {}).then(async () => {
            if (requestedVersion !== imageVersion || requestedModel !== model || !image) return;
            await predictImage();
        });
    }
    async function predictImage() {
        if (!model || !image)
            return;
        const threshold = E.num('threshold', 0, 100);
        if (threshold === null)
            return E.toast('Ngưỡng phải từ 0 đến 100.');
        const version = imageVersion, currentModel = model, currentImage = image;
        predicting = true;
        $('ai-message').textContent = 'Đang nhận diện ảnh...';
        $('predict').disabled = true;
        $('load-model').disabled = true;
        try {
            const p = (await currentModel.predict(currentImage)).sort((a, b) => b.probability - a.probability);
            if (version !== imageVersion || currentModel !== model || !p.length)
                return;
          
            const top = p[0];

            const mapped =
                profiles.resolve(top.className);

            const accepted = Boolean(

                top.probability * 100 >= threshold &&

                mapped &&

                mapped !== 'unknown'
            );


            // Luu cac nhom co diem du doan tu 20%

            const candidates = buildCandidates(p);


            // Luu ket qua nhan dien

            last = {

                label: mapped && mapped !== 'unknown'

                    ? item(mapped).name

                    : top.className,

                id: accepted ? mapped : 'unknown',

                score: top.probability,

                threshold,

                accepted,

                candidates,

                predictions: p.map(x => ({

                    label: x.className,

                    score: x.probability,

                    id: profiles.resolve(x.className)
                        || 'unknown'

                }))
            };


            // Hien thi bieu do diem du doan

            $('prediction-list').innerHTML = E.bars(

                p.map(x => {

                    const id =
                        profiles.resolve(x.className);

                    const matchedItem =
                        id ? item(id) : null;

                    return {

                        label: matchedItem
                            ? matchedItem.name
                            : x.className,

                        value: x.probability * 100,

                        text:
                            E.fmt(
                                x.probability * 100,
                                1
                            ) + '%',

                        color: id === 'unknown'

                            ? '#87998f'

                            : candidateColors[
                                matchedItem?.group
                            ] || '#87998f'
                    };

                }),

                100
            );


            // XU LY CAC TRUONG HOP NHAN DIEN

            if (accepted) {

                $('scan-item').value = mapped;

                $('ai-message').textContent =

                    'Dự đoán: ' +

                    item(mapped).name +

                    '. Hãy kiểm tra và xác nhận.';

            } else if (candidates.length) {

                // Mac dinh xem nhom tiem nang cao nhat

                $('scan-item').value =
                    candidates[0].id;

                $('ai-message').textContent =

                    'AI chưa đủ căn cứ để kết luận. ' +

                    'Hãy khám phá các nhóm chất thải ' +

                    'tiềm năng và xác nhận nhóm phù hợp.';

            } else {

                $('scan-item').value = 'unknown';

                $('ai-message').textContent =

                    'Chưa xác định được nhóm chất thải. ' +

                    'Hãy thử ảnh rõ hơn hoặc lựa chọn thủ công.';
            }


            resetDetails();

            $('scan-confirm').checked = false;

            refresh();
        }
        catch (e) {
            if (version === imageVersion) { $('ai-message').textContent = 'Lỗi nhận diện: ' + e.message; E.toast('Lỗi nhận diện: ' + e.message); }
        }
        finally {
            predicting = false;
            $('predict').disabled = !model || !image || loadingModel;
            $('load-model').disabled = loadingModel;
        }
    }
    $('predict').addEventListener('click', enqueuePrediction);
    E.options('scan-item', data.items, 'unknown');
    E.options('scan-sample', data.items, 'bottle');
    $('scan-sample').addEventListener('change', sample);
    $('scan-file').addEventListener('change', e => {
        const f = e.target.files[0];
        if (!f)
            return;
        if (!f.type.startsWith('image/') || f.size > 15 * 1024 * 1024)
            return E.toast('Chọn ảnh tối đa 15 MB.');
        if (objectURL)
            URL.revokeObjectURL(objectURL);
        objectURL = URL.createObjectURL(f);
        setImage(objectURL);
        e.target.value = '';
    });
    $('camera-start').addEventListener('click', async () => {
        try {
            stopCamera();
            if (!navigator.mediaDevices?.getUserMedia)
                throw Error('Cần localhost hoặc HTTPS.');
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
            if ($('scan').hidden) {
                stopCamera();
                return;
            }
            $('camera-video').srcObject = stream;
            $('camera-video').hidden = false;
            $('camera-shot').hidden = false;
            $('camera-stop').hidden = false;
        }
        catch (e) {
            E.toast('Không mở được camera: ' + e.message);
        }
    });
    $('camera-shot').addEventListener('click', () => {
        const v = $('camera-video');
        if (!v.videoWidth)
            return E.toast('Camera chưa sẵn sàng.');
        const c = document.createElement('canvas');
        c.width = v.videoWidth;
        c.height = v.videoHeight;
        c.getContext('2d').drawImage(v, 0, 0);
        setImage(c.toDataURL('image/jpeg', .9));
        stopCamera();
    });
    $('camera-stop').addEventListener('click', stopCamera);
    E.on(['scan-item', 'scan-polymer', 'scan-condition', 'scan-accept'], 'change', () => {
        $('scan-confirm').checked = false;
        refresh();
    });
    $('scan-confirm').addEventListener('change', refresh);
    $('scan-save').addEventListener('click', () => {
        if (!$('scan-confirm').checked)
            return;
        const x = item($('scan-item').value), d = E.decision(x, $('scan-condition').value, $('scan-accept').value);
        E.record('scan', x.name, {
            decision: d.label,
            polymer: $('scan-polymer').value,
            condition: $('scan-condition').value,
            accept: $('scan-accept').value,
            prediction: last,
            source: last ? 'AI + xác nhận' : 'Xác nhận thủ công / mẫu'
        }, ['law', 'guide', ...x.sources]);
    });
    $('scan-material').addEventListener('click', () => {
        const x = item($('scan-item').value);
        const polymer = $('scan-polymer').value;
        const known = {
            PET: 'pet',
            HDPE: 'pe',
            LDPE: 'pe',
            PP: 'pp',
            PS: 'ps'
        };
        $('material-select').value = x.group === 'plastic' ? (known[polymer] || 'unknown') : x.material;
        $('material-select').dispatchEvent(new Event('change'));
        $('materials').scrollIntoView({behavior:'smooth',block:'start'});
    });
E.scan = { stopCamera, getLast: () => last };

refresh();


// Tu dong nap mo hinh AI khi khoi dong website

const autoLoadModel = () => {

    const modelUrl = $('model-url').value.trim();

    if (
        modelUrl.startsWith(
            'https://teachablemachine.withgoogle.com/models/'
        )
    ) {
        $('load-model').click();
    }

};

if (document.readyState === 'complete') {

    autoLoadModel();

} else {

    window.addEventListener(
        'load',
        autoLoadModel,
        { once: true }
    );

}

// Khoi tao ho so khoa hoc

try {

    refresh();

} catch (error) {

    console.error(
        'Loi khoi tao ho so khoa hoc:',
        error
    );

}

})();
