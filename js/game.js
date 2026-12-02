
/* =========================================================
   ECOPLAY - ECO SORT MISSION
   Tro choi phan loai rac theo cap do
   ========================================================= */

(() => {

    const E = ECO;
    const { esc } = E;

    const root = document.getElementById('game');

    if (!root) return;


    // =====================================================
    // 1. CAC DIEM THU GOM
    // =====================================================

    const bins = [

        {
            id: 'recycle',
            name: 'Tái sử dụng / tái chế',
            color: '#397e9b',
            symbol: '♻',
            description: 'Vật liệu được tiếp nhận để thu hồi'
        },

        {
            id: 'food',
            name: 'Chất thải thực phẩm',
            color: '#438b5a',
            symbol: '✿',
            description: 'Rác thực phẩm được tách riêng'
        },

        {
            id: 'other',
            name: 'Rác sinh hoạt khác',
            color: '#697f8d',
            symbol: '●',
            description: 'Rác không được các điểm khác tiếp nhận'
        },

        {
            id: 'hazard',
            name: 'Thu gom chuyên biệt',
            color: '#a55c58',
            symbol: '!',
            description: 'Pin, bóng đèn và rác điện tử phù hợp'
        }
    ];


    // =====================================================
    // 2. NGAN HANG VAT DUNG
    // =====================================================

    const levels = [

        {
            name: 'Tân binh xanh',

            description:
                'Nhận biết những vật dụng quen thuộc trong cuộc sống.',

            items: [

                {
                    icon: '🍌',
                    name: 'Vỏ chuối',
                    situation: 'Vỏ chuối sau khi ăn, không lẫn bao bì.',
                    bin: 'food',
                    reason: 'Vỏ chuối chứa chất hữu cơ có thể được vi sinh vật phân giải trong điều kiện thích hợp.'
                },

                {
                    icon: '🧴',
                    name: 'Chai nhựa sạch',
                    situation: 'Chai đã được đổ hết nước và được điểm tái chế tiếp nhận.',
                    bin: 'recycle',
                    reason: 'Nhựa phù hợp có thể được phân loại và xử lý để thu hồi nguyên liệu.'
                },

                {
                    icon: '📦',
                    name: 'Bìa carton khô',
                    situation: 'Hộp carton sạch, không dính thức ăn.',
                    bin: 'recycle',
                    reason: 'Carton chứa sợi cellulose có thể được thu hồi để sản xuất giấy và carton mới.'
                },

                {
                    icon: '🧻',
                    name: 'Khăn giấy đã sử dụng',
                    situation: 'Khăn giấy bẩn, không được điểm tái chế hoặc thu gom hữu cơ tiếp nhận.',
                    bin: 'other',
                    reason: 'Giấy nhiễm bẩn không phù hợp với điều kiện thu hồi sợi giấy trong tình huống này.'
                },

                {
                    icon: '🥫',
                    name: 'Lon nhôm sạch',
                    situation: 'Lon nước đã được đổ hết chất lỏng.',
                    bin: 'recycle',
                    reason: 'Nhôm có thể được thu hồi và xử lý công nghiệp để tạo nguyên liệu kim loại mới.'
                },

                {
                    icon: '🔋',
                    name: 'Pin lithium cũ',
                    situation: 'Pin đã qua sử dụng từ thiết bị điện tử.',
                    bin: 'hazard',
                    reason: 'Pin lithium có nguy cơ chập điện và cháy nếu bị xử lý không phù hợp. Cần chuyển giao cho người phụ trách.'
                }
            ]
        },


        {
            name: 'Chuyên gia phân loại',

            description:
                'Vận dụng kiến thức về cấu tạo và tính chất vật liệu.',

            items: [

                {
                    icon: '🍎',
                    name: 'Lõi táo',
                    situation: 'Phần còn lại sau khi ăn táo.',
                    bin: 'food',
                    reason: 'Lõi táo chứa cellulose, pectin, nước và các hợp chất hữu cơ có thể bị phân giải sinh học.'
                },

                {
                    icon: '📄',
                    name: 'Giấy in một mặt',
                    situation: 'Giấy còn sạch, khô và có thể sử dụng mặt còn lại.',
                    bin: 'recycle',
                    reason: 'Có thể ưu tiên sử dụng làm giấy nháp trước khi chuyển sang tái chế để tận dụng sợi cellulose.'
                },

                {
                    icon: '🍾',
                    name: 'Chai thủy tinh nguyên vẹn',
                    situation: 'Chai sạch, không nứt vỡ và được nơi thu gom tiếp nhận.',
                    bin: 'recycle',
                    reason: 'Thủy tinh phù hợp có thể được xử lý nhiệt trong nhà máy để tạo sản phẩm mới.'
                },

                {
                    icon: '🥡',
                    name: 'Hộp xốp dính thức ăn',
                    situation: 'Điểm tái chế của trường không tiếp nhận hộp xốp.',
                    bin: 'other',
                    reason: 'Xốp thường có cấu trúc chứa nhiều khoảng khí và khó thu hồi trong hệ thống thông thường, đặc biệt khi nhiễm bẩn.'
                },

                {
                    icon: '🥛',
                    name: 'Hộp sữa nhiều lớp',
                    situation: 'Trường chưa có điểm tiếp nhận bao bì giấy nhiều lớp.',
                    bin: 'other',
                    reason: 'Bao bì nhiều lớp có thể chứa giấy, polymer và nhôm. Việc thu hồi cần dây chuyền phù hợp.'
                },

                {
                    icon: '🍚',
                    name: 'Cơm thừa',
                    situation: 'Cơm còn lại sau bữa trưa, không lẫn bao bì.',
                    bin: 'food',
                    reason: 'Cơm chứa nhiều tinh bột và có thể bị vi sinh vật phân giải. Cần thu gom riêng và xử lý phù hợp.'
                }
            ]
        },


        {
            name: 'Người bảo vệ môi trường',

            description:
                'Giải quyết các tình huống phân loại phức tạp hơn.',

            items: [

                {
                    icon: '🛍️',
                    name: 'Túi nylon đã qua sử dụng',
                    situation: 'Không có điểm thu hồi màng nhựa tại trường.',
                    bin: 'other',
                    reason: 'Màng nhựa cần hệ thống thu hồi phù hợp và có thể gây vướng thiết bị phân loại thông thường.'
                },

                {
                    icon: '🍕',
                    name: 'Carton còn dính thức ăn',
                    situation: 'Carton nhiễm bẩn, không được điểm tái chế tiếp nhận.',
                    bin: 'other',
                    reason: 'Thức ăn và dầu mỡ có thể ảnh hưởng đến chất lượng sợi giấy thu hồi. Khả năng tiếp nhận phụ thuộc cơ sở xử lý.'
                },

                {
                    icon: '🍊',
                    name: 'Vỏ cam',
                    situation: 'Vỏ cam đã được tách khỏi bao bì.',
                    bin: 'food',
                    reason: 'Vỏ cam chứa nước, cellulose, pectin và các hợp chất hữu cơ thực vật.'
                },

                {
                    icon: '💡',
                    name: 'Bóng đèn huỳnh quang hỏng',
                    situation: 'Bóng đèn còn nguyên vẹn nhưng không sử dụng được.',
                    bin: 'hazard',
                    reason: 'Một số bóng đèn huỳnh quang chứa thủy ngân. Học sinh cần báo người phụ trách, không tự tháo hoặc làm vỡ.'
                },

                {
                    icon: '🔌',
                    name: 'Dây cáp điện tử hỏng',
                    situation: 'Dây cáp không còn sử dụng và có điểm thu gom rác điện tử.',
                    bin: 'hazard',
                    reason: 'Dây cáp chứa nhiều loại vật liệu như kim loại và polymer. Nên chuyển giao cho đơn vị thu hồi điện tử phù hợp.'
                },

                {
                    icon: '🥫',
                    name: 'Hộp thép sạch',
                    situation: 'Hộp đã được làm sạch và được điểm thu hồi kim loại tiếp nhận.',
                    bin: 'recycle',
                    reason: 'Thép có thể được thu hồi bằng quy trình công nghiệp phù hợp, giúp tận dụng lại nguồn vật liệu.'
                }
            ]
        }
    ];


    const totalItems = levels.reduce(
        (sum, level) => sum + level.items.length,
        0
    );


    // =====================================================
    // 3. GIAO DIEN VA CSS RIENG
    // =====================================================

    const style = document.createElement('style');

    style.textContent = `

        #game .ep-shell {
            display: grid;
            gap: 20px;
        }

        #game .ep-banner {
            background: linear-gradient(
                135deg, #163e31, #32745a
            );
            color: white;
            border-radius: 22px;
            padding: 30px;
        }

        #game .ep-banner h2 {
            color: white;
            font-size: 34px;
            margin: 8px 0;
        }

        #game .ep-kicker {
            color: #c2eba9;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 2px;
        }

        #game .ep-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            margin-top: 22px;
        }

        #game .ep-stat {
            background: rgba(255,255,255,.10);
            border: 1px solid rgba(255,255,255,.15);
            border-radius: 14px;
            padding: 16px;
        }

        #game .ep-stat small {
            color: #d2e8d9;
        }

        #game .ep-stat strong {
            display: block;
            color: white;
            font-size: 28px;
            margin-top: 4px;
        }

        #game .ep-progress {
            background: rgba(255,255,255,.18);
            border-radius: 30px;
            height: 9px;
            margin-top: 18px;
            overflow: hidden;
        }

        #game #ep-progress-fill {
            height: 100%;
            width: 0;
            background: #bde7a9;
            border-radius: 30px;
            transition: width .35s ease;
        }

        #game .ep-levels {
            display: grid;
            grid-template-columns: repeat(3,1fr);
            gap: 10px;
        }

        #game .ep-level {
            background: #f5f8f4;
            border: 1px solid #dce6dc;
            border-radius: 12px;
            padding: 14px;
            font-size: 13px;
            font-weight: 700;
            text-align: center;
        }

        #game .ep-level.active {
            background: #dfefdf;
            color: #23674d;
            border: 2px solid #438b5a;
        }

        #game .ep-level.complete {
            background: #23674d;
            color: white;
        }

        #game .ep-object {
            background: radial-gradient(
                circle, #ffffff, #e9f2e8
            );
            border: 1px solid #d9e6d8;
            border-radius: 20px;
            padding: 28px;
            text-align: center;
            cursor: grab;
            margin: 18px 0;
            animation: epAppear .3s ease;
        }

        #game .ep-object:active {
            cursor: grabbing;
        }

        #game .ep-object-icon {
            display: block;
            font-size: 86px;
            line-height: 1.4;
            filter: drop-shadow(
                0 8px 5px rgba(0,0,0,.09)
            );
        }

        #game .ep-object h2 {
            margin: 8px 0;
        }

        #game .ep-bins {
            display: grid;
            grid-template-columns: repeat(4,1fr);
            gap: 12px;
            margin: 20px 0;
        }

        #game .ep-bin {
            background: white;
            border: 2px solid #dce6dc;
            border-radius: 18px;
            padding: 16px 10px;
            color: #183f31;
            font: inherit;
            cursor: pointer;
            transition: transform .18s, background .18s;
        }

        #game .ep-bin svg {
            width: 90px;
            height: 100px;
            pointer-events: none;
        }

        #game .ep-bin:hover,
        #game .ep-bin.over {
            background: #eaf4e9;
            transform: translateY(-5px);
            border-color: #438b5a;
        }

        #game .ep-bin:disabled {
            cursor: default;
            transform: none;
        }

        #game .ep-bin.correct {
            background: #e0f2df;
            border-color: #438b5a;
        }

        #game .ep-bin.incorrect {
            background: #fff0ed;
            border-color: #b85a4e;
        }

        #game .ep-bin strong {
            display: block;
            font-size: 14px;
        }

        #game .ep-bin small {
            display: block;
            font-size: 11px;
            margin-top: 6px;
            opacity: .75;
        }

        #game .ep-feedback {
            border-radius: 14px;
            background: #eef3ec;
            padding: 18px;
            margin: 16px 0;
            line-height: 1.6;
        }

        #game .ep-feedback.good {
            background: #e0f2df;
            border-left: 4px solid #438b5a;
        }

        #game .ep-feedback.bad {
            background: #fff0ed;
            border-left: 4px solid #b85a4e;
        }

        #game .ep-center {
            text-align: center;
        }

        #game .ep-review {
            border: 1px solid #dce6dc;
            border-radius: 14px;
            padding: 16px;
            margin: 10px 0;
            text-align: left;
        }

        #game .ep-trophy {
            font-size: 86px;
        }

        #game .ep-big-score {
            font-size: 46px;
            color: #23674d;
            font-weight: 800;
            margin: 14px 0;
        }

        #game [hidden] {
            display: none !important;
        }

        @keyframes epAppear {

            from {
                opacity: 0;
                transform: translateY(8px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media(max-width: 750px) {

            #game .ep-bins {
                grid-template-columns: repeat(2,1fr);
            }

            #game .ep-banner {
                padding: 20px;
            }

            #game .ep-banner h2 {
                font-size: 26px;
            }

            #game .ep-level {
                padding: 10px 5px;
                font-size: 11px;
            }

            #game .ep-stat {
                padding: 10px;
            }

            #game .ep-stat strong {
                font-size: 21px;
            }
        }

        @media(prefers-reduced-motion: reduce) {

            #game *,
            #game *::before,
            #game *::after {
                animation: none !important;
                transition: none !important;
            }
        }
    `;

    document.head.appendChild(style);


    root.innerHTML = `

        <div class="page-heading">

            <p class="eyebrow">04 / CỦNG CỐ KIẾN THỨC</p>

           	<h1>EcoPlay – Thử thách xanh</h1>

            <p>
                Vận dụng kiến thức khoa học
                để hoàn thành nhiệm vụ bảo vệ môi trường.
            </p>

        </div>


        <div class="ep-shell">

            <div class="ep-banner">

                <p class="ep-kicker">NHIỆM VỤ PHÂN LOẠI</p>

                <h2>🌿 Biệt đội xanh</h2>

                <p>
                    Phân loại thông minh.
                    Tích lũy điểm xanh.
                    Hoàn thành nhiệm vụ!
                </p>

                <div class="ep-stats">

                    <div class="ep-stat">
                        <small>Điểm xanh</small>
                        <strong id="ep-score">0</strong>
                    </div>

                    <div class="ep-stat">
                        <small>Chuỗi đúng liên tiếp</small>
                        <strong id="ep-combo">0×</strong>
                    </div>

                    <div class="ep-stat">
                        <small>Tiến độ</small>
                        <strong id="ep-count">0/${totalItems}</strong>
                    </div>

                </div>

                <div class="ep-progress">

                    <div id="ep-progress-fill"></div>

                </div>

            </div>


            <!-- MAN HINH BAT DAU -->

            <article class="panel" id="ep-intro">

                <div class="ep-center">

                    <div class="ep-trophy">🌍</div>

                    <h2>Sẵn sàng trở thành Biệt đội xanh?</h2>

                    <p>
                        Hoàn thành ba màn chơi
                        với độ khó tăng dần.
                    </p>

                </div>

                <div class="form-grid">

                    <div class="library-item">

                        <h3>🎯 Nhiệm vụ</h3>

                        <p>
                            Chọn đúng điểm thu gom
                            cho từng vật dụng.
                        </p>

                    </div>

                    <div class="library-item">

                        <h3>⭐ Điểm thưởng</h3>

                        <p>
                            Đúng lần đầu: +100 điểm.
                            Đúng sau khi thử lại: +50 điểm.
                        </p>

                    </div>

                    <div class="library-item">

                        <h3>🔥 Chuỗi đúng liên tiếp</h3>

                        <p>
                            Mỗi 3 lượt đúng liên tiếp
                            ngay lần đầu được thưởng thêm
                            20 điểm.
                        </p>

                    </div>

                    <div class="library-item">

                        <h3>🧠 Khám phá khoa học</h3>

                        <p>
                            Đọc lời giải thích sau mỗi lượt
                            để hiểu cơ sở phân loại.
                        </p>

                    </div>

                </div>

                <div class="notice">

                    <strong>Điều kiện của tình huống:</strong>

                    <p>
                        Trường có điểm tiếp nhận chai nhựa,
                        giấy và carton sạch, lon kim loại,
                        chai lọ thủy tinh nguyên vẹn.
                        Rác thực phẩm được tách riêng.
                        Pin và rác điện tử có điểm
                        thu gom chuyên biệt.
                    </p>

                    <p>
                        Trong trò chơi, khả năng tiếp nhận
                        của từng vật dụng được mô tả cụ thể.
                        Các điểm thu gom không đại diện
                        cho bốn nhóm phân loại pháp lý.
                    </p>

                </div>

                <div class="ep-center">

                    <button
                        class="btn primary"
                        id="ep-start"
                        type="button"
                    >
                        Bắt đầu nhiệm vụ →
                    </button>

                </div>

            </article>


            <!-- MAN HINH TRO CHOI -->

            <article class="panel" id="ep-play" hidden>

                <div class="ep-levels" id="ep-levels"></div>

                <h2 id="ep-level-title"></h2>

                <p class="hint" id="ep-level-description"></p>

                <div
                    id="ep-object"
                    class="ep-object"
                    draggable="true"
                    tabindex="-1"
                ></div>

                <h3 class="ep-center">
                    Vật dụng này nên được đưa đến đâu?
                </h3>

                <p class="hint ep-center">
                    Nhấn vào điểm thu gom hoặc
                    kéo thẻ vật dụng đến vị trí phù hợp.
                </p>

                <div id="ep-bins" class="ep-bins"></div>

                <div
                    id="ep-feedback"
                    class="ep-feedback"
                    role="status"
                    aria-live="polite"
                >
                    Hãy lựa chọn điểm thu gom.
                </div>

                <div class="actions">

                    <button
                        class="btn primary"
                        id="ep-next"
                        type="button"
                        hidden
                    >
                        Vật dụng tiếp theo →
                    </button>

                    <button
                        class="btn"
                        id="ep-restart"
                        type="button"
                    >
                        Chơi lại
                    </button>

                </div>

            </article>


            <!-- MAN HINH KET QUA -->

            <article class="panel" id="ep-end" hidden></article>

        </div>

    `;


    const $ = id => document.getElementById(id);


    // =====================================================
    // 4. TRANG THAI TRO CHOI
    // =====================================================

    let levelIndex = 0;

    let itemIndex = 0;

    let queue = [];

    let score = 0;

    let combo = 0;

    let bestCombo = 0;

    let completed = 0;

    let firstCorrect = 0;

    let wrongAttempts = 0;

    let currentMistakes = 0;

    let review = [];

    let locked = false;

    let phase = 'intro';


    function shuffle(items) {

        const result = [...items];

        for (let i = result.length - 1; i > 0; i--) {

            const j =
                Math.floor(Math.random() * (i + 1));

            [result[i], result[j]] =
                [result[j], result[i]];
        }

        return result;
    }


    function currentItem() {

        return queue[itemIndex];
    }


    function currentToken() {

        return `${levelIndex}-${itemIndex}`;
    }


    function showScreen(screen) {

        phase = screen;

        ['intro', 'play', 'end'].forEach(name => {

            $('ep-' + name).hidden =
                name !== screen;
        });
    }


    // =====================================================
    // 5. VE DIEM THU GOM
    // =====================================================

    function binSVG(bin) {

        return `

            <svg viewBox="0 0 100 110"
                aria-hidden="true">

                <rect x="14" y="22"
                    width="72" height="11"
                    rx="4" fill="${bin.color}"/>

                <rect x="36" y="12"
                    width="28" height="10"
                    rx="4" fill="${bin.color}"/>

                <path
                    d="M20 38H80L73 96H27Z"
                    fill="${bin.color}"/>

                <path
                    d="M26 45V83"
                    stroke="white"
                    opacity=".18"
                    stroke-width="4"/>

                <text
                    x="50" y="76"
                    fill="white"
                    text-anchor="middle"
                    font-size="34"
                    font-weight="bold">

                    ${esc(bin.symbol)}

                </text>

                <circle cx="33" cy="99"
                    r="6" fill="#344943"/>

                <circle cx="67" cy="99"
                    r="6" fill="#344943"/>

            </svg>
        `;
    }


    function renderBins() {

        $('ep-bins').innerHTML =

            bins.map(bin => `

                <button
                    class="ep-bin"
                    type="button"
                    data-bin="${bin.id}"
                >

                    ${binSVG(bin)}

                    <strong>
                        ${esc(bin.name)}
                    </strong>

                    <small>
                        ${esc(bin.description)}
                    </small>

                </button>

            `).join('');
    }


    // =====================================================
    // 6. CAP NHAT GIAO DIEN
    // =====================================================

    function updateStats() {

        $('ep-score').textContent = score;

        $('ep-combo').textContent = combo + '×';

        $('ep-count').textContent =
            `${completed}/${totalItems}`;

        $('ep-progress-fill').style.width =
            `${completed / totalItems * 100}%`;
    }


    function renderLevels() {

        $('ep-levels').innerHTML =

            levels.map((level, i) => `

                <div class="ep-level ${
                    i < levelIndex
                        ? 'complete'
                        : i === levelIndex
                            ? 'active'
                            : ''
                }">

                    ${i < levelIndex ? '✓ ' : ''}

                    Màn ${i + 1}

                    <br/>

                    ${esc(level.name)}

                </div>

            `).join('');
    }


    function renderQuestion() {

        const level = levels[levelIndex];

        const item = currentItem();

        locked = false;

        currentMistakes = 0;

        renderLevels();

        renderBins();

        updateStats();

        $('ep-level-title').textContent =
            level.name;

        $('ep-level-description').textContent =
            level.description;

        $('ep-object').draggable = true;

        $('ep-object').innerHTML = `

            <p class="eyebrow">
                VẬT DỤNG CẦN PHÂN LOẠI
            </p>

            <span class="ep-object-icon"
                aria-hidden="true">

                ${esc(item.icon)}

            </span>

            <h2>${esc(item.name)}</h2>

            <p>${esc(item.situation)}</p>
        `;

        $('ep-feedback').className =
            'ep-feedback';

        $('ep-feedback').textContent =
            'Hãy lựa chọn điểm thu gom phù hợp.';

        $('ep-next').hidden = true;
    }


    // =====================================================
    // 7. XU LY DAP AN
    // =====================================================

    function answer(binId) {

        if (phase !== 'play' || locked) return;

        const item = currentItem();

        const feedback = $('ep-feedback');

        const buttons = [
            ...$('ep-bins').querySelectorAll('[data-bin]')
        ];

        buttons.forEach(button => {

            button.classList.remove(
                'correct',
                'incorrect',
                'over'
            );
        });

        const chosen = buttons.find(
            button => button.dataset.bin === binId
        );

        if (!chosen) return;


        // TRA LOI SAI

        if (binId !== item.bin) {

            currentMistakes++;

            wrongAttempts++;

            combo = 0;

            if (currentMistakes === 1) {

                review.push(item);
            }

            chosen.classList.add('incorrect');

            feedback.className =
                'ep-feedback bad';

            feedback.innerHTML = `

                <h3>Chưa chính xác!</h3>

                <p>
                    Hãy xem xét lại thành phần,
                    tình trạng vật dụng và khả năng
                    tiếp nhận của điểm thu gom.
                </p>

                <p>Em có thể thử lại.</p>
            `;

            updateStats();

            return;
        }


        // TRA LOI DUNG

        locked = true;

        completed++;

        let earned = 50;

        let bonus = 0;

        if (currentMistakes === 0) {

            earned = 100;

            firstCorrect++;

            combo++;

            bestCombo =
                Math.max(bestCombo, combo);

            if (combo % 3 === 0) {

                bonus = 20;
            }
        }

        score += earned + bonus;

        chosen.classList.add('correct');

        buttons.forEach(button => {

            button.disabled = true;
        });

        $('ep-object').draggable = false;

        feedback.className =
            'ep-feedback good';

        feedback.innerHTML = `

            <h3>
                ✓ Chính xác! +${earned} điểm
            </h3>

            ${
                bonus
                   ? `<p><strong>🔥 Chuỗi đúng ${combo} lượt:
                       +${bonus} điểm thưởng!</strong></p>`
                    : ''
            }

            <p>
                <strong>Giải thích khoa học:</strong>
                ${esc(item.reason)}
            </p>

            <p>
                <strong>Điểm thu gom phù hợp:</strong>

                ${esc(
                    bins.find(bin =>
                        bin.id === item.bin
                    ).name
                )}
            </p>
        `;

        updateStats();

        $('ep-next').hidden = false;

        if (itemIndex === queue.length - 1) {

            $('ep-next').textContent =
                levelIndex === levels.length - 1
                    ? 'Xem kết quả →'
                    : 'Sang màn tiếp theo →';

        } else {

            $('ep-next').textContent =
                'Vật dụng tiếp theo →';
        }

        $('ep-next').focus({
            preventScroll: true
        });
    }


    // =====================================================
    // 8. BAT DAU VA CHUYEN MAN
    // =====================================================

    function startGame() {

        levelIndex = 0;

        itemIndex = 0;

        score = 0;

        combo = 0;

        bestCombo = 0;

        completed = 0;

        firstCorrect = 0;

        wrongAttempts = 0;

        currentMistakes = 0;

        review = [];

        locked = false;

        queue = shuffle(levels[0].items);

        showScreen('play');

        renderQuestion();

        $('ep-play').scrollIntoView({
            block: 'start'
        });
    }


    function nextQuestion() {

        if (!locked || phase !== 'play') return;

        itemIndex++;

        if (itemIndex >= queue.length) {

            levelIndex++;

            if (levelIndex >= levels.length) {

                finishGame();

                return;
            }

            itemIndex = 0;

            queue = shuffle(
                levels[levelIndex].items
            );
        }

        renderQuestion();

        $('ep-object').focus({
            preventScroll: true
        });
    }


    // =====================================================
    // 9. TONG KET TRO CHOI
    // =====================================================

    function finishGame() {

        const accuracy = Math.round(
            firstCorrect / totalItems * 100
        );

        let rank = 'Tân binh xanh';

        let trophy = '🥉';

        if (accuracy >= 90) {

            rank = 'Đại sứ môi trường';

            trophy = '🏆';

        } else if (accuracy >= 70) {

            rank = 'Chuyên gia xanh';

            trophy = '🥈';
        }


        $('ep-end').innerHTML = `

            <div class="ep-center">

                <div class="ep-trophy">
                    ${trophy}
                </div>

                <p class="eyebrow">
                    NHIỆM VỤ HOÀN THÀNH
                </p>

                <h2>${esc(rank)}</h2>

                <div class="ep-big-score">
                    ${score} điểm
                </div>

                <p>
                    Em đã hoàn thành toàn bộ
                    ba màn chơi của Biệt đội xanh!
                </p>

            </div>


            <div class="form-grid">

                <div class="library-item">

                    <h3>🎯 Đúng ngay lần đầu</h3>

                    <p>
                        <strong>${accuracy}%</strong>
                        — ${firstCorrect}/${totalItems}
                        vật dụng.
                    </p>

                </div>

                <div class="library-item">

                    <h3>🔥 Chuỗi đúng dài nhất</h3>

                    <p>
                        <strong>${bestCombo}</strong>
                        lượt đúng liên tiếp.
                    </p>

                </div>

                <div class="library-item">

                    <h3>♻️ Vật dụng hoàn thành</h3>

                    <p>
                        <strong>
                            ${completed}/${totalItems}
                        </strong>
                    </p>

                </div>

                <div class="library-item">

                    <h3>💡 Số lần thử sai</h3>

                    <p>
                        <strong>${wrongAttempts}</strong>
                        lần.
                    </p>

                </div>

            </div>


            <h2>Ôn lại kiến thức</h2>

            ${
                review.length
                    ? review.map(item => `

                        <div class="ep-review">

                            <h3>
                                ${esc(item.icon)}
                                ${esc(item.name)}
                            </h3>

                            <p>

                                <strong>
                                    Điểm thu gom:
                                </strong>

                                ${esc(
                                    bins.find(bin =>
                                        bin.id === item.bin
                                    ).name
                                )}

                            </p>

                            <p>
                                ${esc(item.reason)}
                            </p>

                        </div>

                    `).join('')

                    : `
                        <div class="notice">
                            Tuyệt vời!
                            Em đã phân loại đúng tất cả
                            vật dụng ngay lần đầu.
                        </div>
                    `
            }


            <p class="hint">
                Kết quả phản ánh hoạt động trong
                trò chơi, không phải chứng nhận
                năng lực phân loại thực tế.
            </p>

            <h3>Nguồn kiến thức tham khảo</h3>

            ${E.sources([
                'epaRecycle',
                'compost',
                'guide',
                'who'
            ])}

            <div class="actions">

                <button
                    class="btn primary"
                    id="ep-play-again"
                    type="button"
                >
                    ↻ Chơi lại
                </button>

                <a class="btn" href="#home">
                    Về trang chủ
                </a>

            </div>
        `;

        showScreen('end');

        updateStats();

        $('ep-play-again').onclick =
            startGame;

        $('ep-end').scrollIntoView({
            block: 'start'
        });
    }


    // =====================================================
    // 10. SU KIEN BAM VA KEO THA
    // =====================================================

    $('ep-start').onclick =
        startGame;

    $('ep-next').onclick =
        nextQuestion;

    $('ep-restart').onclick = () => {

        if (
            window.confirm(
                'Em có muốn bắt đầu lại nhiệm vụ không?'
            )
        ) {

            startGame();
        }
    };


    // Chon diem thu gom bang chuot,
    // cam ung hoac ban phim.

    $('ep-bins').addEventListener(
        'click',
        event => {

            const button =
                event.target.closest('[data-bin]');

            if (button) {

                answer(button.dataset.bin);
            }
        }
    );


    // Bat dau keo vat dung.

    $('ep-object').addEventListener(
        'dragstart',
        event => {

            if (locked || phase !== 'play') {

                event.preventDefault();

                return;
            }

            event.dataTransfer.setData(
                'text/plain',
                currentToken()
            );

            event.dataTransfer.effectAllowed =
                'move';
        }
    );


    // Hieu ung khi keo qua diem thu gom.

    $('ep-bins').addEventListener(
        'dragover',
        event => {

            const button =
                event.target.closest('[data-bin]');

            if (!button || locked) return;

            event.preventDefault();

            button.classList.add('over');

            event.dataTransfer.dropEffect =
                'move';
        }
    );


    $('ep-bins').addEventListener(
        'dragleave',
        event => {

            const button =
                event.target.closest('[data-bin]');

            if (
                button &&
                !button.contains(event.relatedTarget)
            ) {

                button.classList.remove('over');
            }
        }
    );


    // Tha vat dung vao diem thu gom.

    $('ep-bins').addEventListener(
        'drop',
        event => {

            event.preventDefault();

            const button =
                event.target.closest('[data-bin]');

            if (!button || locked) return;

            button.classList.remove('over');

            const token =
                event.dataTransfer.getData(
                    'text/plain'
                );

            if (token !== currentToken()) return;

            answer(button.dataset.bin);
        }
    );


    $('ep-object').addEventListener(
        'dragend',
        () => {

            $('ep-bins')
                .querySelectorAll('.over')
                .forEach(button => {

                    button.classList.remove('over');
                });
        }
    );


    // =====================================================
    // KHOI TAO
    // =====================================================

    updateStats();

    showScreen('intro');

})();
