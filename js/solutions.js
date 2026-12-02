(() => {

    const E = ECO, { $, esc } = E;

    // =========================================================
    // 1. CO SO TRI THUC GIAI PHAP
    // =========================================================

    const solutionProfiles = {

        food: {
            label: 'Chất thải thực phẩm',

            priority:
                'Ưu tiên giảm lãng phí thực phẩm. Phần đã phát sinh nên được tách riêng và chuyển sang phương án xử lý hữu cơ phù hợp.',

            sorting:
                'Tách thức ăn khỏi bao bì nhựa, kim loại, thủy tinh, tem hoặc dây buộc trước khi thu gom.',

            preparation:
                'Loại bỏ bao bì và vật liệu không phù hợp. Nguyên liệu dùng cho compost cần được phân loại trước.',

            reuse:
                'Thay vì xem thức ăn thừa là vật liệu tái sử dụng, nên ưu tiên phòng ngừa lãng phí ngay từ khi lấy và sử dụng thực phẩm.',

            recovery:
                'Rau, quả, lá cây và một số chất hữu cơ phù hợp có thể được xử lý bằng compost có quản lý.',

            avoid:
                'Không trộn với nhựa, kim loại hoặc vật nguy hại. Không đưa thịt, cá, sữa và nhiều dầu mỡ vào đống ủ sân vườn thông thường.',

            school:
                'Bố trí thùng hữu cơ riêng tại căn tin, hướng dẫn loại bỏ bao bì và xây dựng mô hình compost có người phụ trách.',

            safety:
                'Giữ vệ sinh khu thu gom, rửa tay sau khi thao tác và không xử lý vật liệu bất thường hoặc không rõ nguồn gốc.',

            sources: ['law', 'compost', 'who']
        },

        plastic: {
            label: 'Rác nhựa',

            priority:
                'Ưu tiên giảm đồ nhựa dùng một lần; sau đó tái sử dụng khi phù hợp và chuyển giao tái chế nếu cơ sở tiếp nhận.',

            sorting:
                'Quan sát loại vật dụng và ký hiệu vật liệu nếu có. Mã nhựa giúp nhận biết polymer nhưng không đồng nghĩa chắc chắn được tái chế.',

            preparation:
                'Đổ hết chất lỏng và loại bỏ thức ăn còn sót. Làm sạch theo yêu cầu của điểm thu gom.',

            reuse:
                'Chỉ tái sử dụng khi vật dụng còn nguyên vẹn, sạch và phù hợp với mục đích sử dụng.',

            recovery:
                'Khả năng tái chế phụ thuộc loại nhựa và hệ thống tiếp nhận tại địa phương.',

            avoid:
                'Không đốt nhựa ngoài trời, không xả xuống cống hoặc môi trường.',

            school:
                'Khuyến khích bình nước và dụng cụ dùng nhiều lần; giảm ly, túi và ống hút dùng một lần; bố trí điểm thu gom nhựa phù hợp.',

            safety:
                'Không tự nung, đốt hoặc thử nghiệm nhiệt với nhựa trong hoạt động học sinh.',

            sources: ['bank', 'epaRecycle', 'who']
        },

        paper: {
            label: 'Giấy & bìa carton',

            priority:
                'Giảm in không cần thiết, sử dụng hai mặt và tái sử dụng trước khi chuyển giấy phù hợp sang dòng tái chế.',

            sorting:
                'Tách giấy và carton khỏi thức ăn, chất lỏng và vật liệu ướt.',

            preparation:
                'Giữ giấy sạch, khô và gấp phẳng carton để giảm thể tích.',

            reuse:
                'Giấy một mặt có thể dùng làm giấy nháp; hộp carton sạch còn chắc có thể được sử dụng lại.',

            recovery:
                'Nhiều loại giấy và carton có thể được tái chế, nhưng khả năng tiếp nhận phụ thuộc lớp phủ, mức nhiễm bẩn và chương trình thu gom.',

            avoid:
                'Không mặc định mọi vật liệu có thành phần giấy đều tái chế giống nhau. Bao bì nhiều lớp cần kiểm tra riêng.',

            school:
                'Đặt khay giấy nháp, khuyến khích in hai mặt và thu gom giấy, carton riêng trong điều kiện sạch và khô.',

            safety:
                'Không tái sử dụng bao bì giấy đã tiếp xúc hóa chất hoặc chất không xác định.',

            sources: ['epaRecycle', 'law']
        },

        metal: {
            label: 'Kim loại & thủy tinh',

            priority:
                'Ưu tiên tái sử dụng vật dụng còn an toàn và chuyển lon kim loại, chai lọ thủy tinh phù hợp tới hệ thống thu hồi.',

            sorting:
                'Tách kim loại và thủy tinh khỏi chất thải thực phẩm; phân biệt chai lọ nguyên vẹn với thủy tinh bị vỡ.',

            preparation:
                'Đổ hết chất lỏng và loại bỏ phần thực phẩm còn sót theo yêu cầu của nơi tiếp nhận.',

            reuse:
                'Chỉ tái sử dụng chai, lọ hoặc vật chứa còn nguyên vẹn và phù hợp.',

            recovery:
                'Lon kim loại và nhiều chai lọ thủy tinh có thể được thu hồi, nhưng phải kiểm tra quy định của cơ sở tiếp nhận.',

            avoid:
                'Không để mảnh thủy tinh vỡ lẫn tự do trong thùng. Không tự xử lý vật chứa còn hóa chất hoặc áp suất.',

            school:
                'Bố trí điểm thu gom có nhãn rõ. Thủy tinh vỡ hoặc vật sắc nhọn phải báo người phụ trách.',

            safety:
                'Không chạm trực tiếp vào mảnh thủy tinh sắc hoặc vật kim loại có cạnh nguy hiểm.',

            sources: ['epaRecycle', 'who', 'law']
        },

        other: {
            label: 'Rác nguy hại & rác khó tái chế khác',

            priority:
                'Ưu tiên nhận diện nguy cơ, không tự xử lý và chuyển giao cho điểm thu gom hoặc đơn vị phù hợp.',

            sorting:
                'Tách pin, thiết bị điện tử, bóng đèn, bao bì còn hóa chất và vật không xác định khỏi các dòng rác thông thường.',

            preparation:
                'Giữ vật dụng nguyên vẹn. Không mở, rửa hoặc pha trộn vật chứa hóa chất hay vật không rõ thành phần.',

            reuse:
                'Không tái sử dụng vật nguy hại hoặc bao bì hóa chất cho mục đích khác nếu không có hướng dẫn chuyên môn.',

            recovery:
                'Pin và thiết bị điện tử có thể có hệ thống thu hồi chuyên biệt. Các loại rác khó tái chế cần xử lý tùy loại.',

            avoid:
                'Không tháo, đập hoặc đốt pin và thiết bị điện tử; không đổ hóa chất xuống cống.',

            school:
                'Thiết lập điểm thu gom pin và rác điện tử có người phụ trách; không để học sinh tự xử lý vật nghi nguy hại.',

            safety:
                'Nếu không xác định được vật liệu hoặc mức nguy hiểm, dừng thao tác và báo người phụ trách.',

            sources: ['guide', 'who', 'law']
        }
    };

    E.solutionProfiles = solutionProfiles;

    // =========================================================
    // CO SO KHOA HOC CHO TUNG VAT DUNG
    // =========================================================

    Object.assign(E.data.sources, {
        polymerScience: {
            title: 'Chemical aspects of polymer recycling (2021)',
            url: 'https://doi.org/10.1016/J.AIEPR.2021.06.002',
            note: 'Cấu trúc polymer và cơ chế tái chế nhựa.'
        },

        glassScience: {
            title: 'Glass Packaging Institute – Facts About Glass',
            url: 'https://www.gpi.org/facts-about-glass',
            note: 'Thành phần và quy trình thu hồi thủy tinh.'
        },

        batteryScience: {
            title: 'US EPA – Used Household Batteries',
            url: 'https://www.epa.gov/recycle/used-household-batteries',
            note: 'Phân loại pin và rủi ro hóa học.'
        },

        compostScience: {
            title: 'US EPA – Approaches to Composting',
            url: 'https://www.epa.gov/sustainable-management-food/approaches-composting',
            note: 'Cơ chế sinh học và điều kiện ủ compost.'
        },

        paperScience: {
            title: 'BioResources – Assessing repulpability and fiber properties in recovered paper products',
            url: 'https://bioresources.cnr.ncsu.edu/resources/assing-repulpability-and-fiber-properties-in-recovered-paper-products/'.replace('assing-', 'assessing-'),
            note: 'Khả năng thu hồi và tính chất sợi giấy.'
        }
    });

    const itemScience = {

        // 1. NHUA

        bottle: {
            composition:
                'Chai nước giải khát thường được sản xuất từ PET (polyethylene terephthalate). Đây là polymer có nhóm ester và vòng thơm trong mạch phân tử. Cần đọc ký hiệu trên chai để xác nhận.',

            property:
                'PET có độ bền cơ học tương đối cao, nhẹ và trong suốt. Dưới tác động của ánh sáng, nhiệt và ma sát, vật liệu có thể suy giảm tính chất và phân mảnh.',

            mechanism:
                'Trong tái chế cơ học, chai phù hợp được phân loại, làm sạch, nghiền thành mảnh và xử lý nhiệt để tạo nguyên liệu cho sản phẩm mới.',

            reason:
                'Phân loại đúng polymer và loại bỏ tạp chất giúp nâng cao chất lượng nguyên liệu tái chế. Giảm sử dụng chai dùng một lần còn giúp hạn chế nhu cầu sản xuất nhựa mới.',

            sources: ['polymerScience', 'epaRecycle', 'noaa']
        },

        cup: {
            composition:
                'Ly và hộp nhựa có thể được làm từ PP, PET, PS hoặc các polymer khác. PP có nhóm methyl gắn bên cạnh mạch carbon.',

            property:
                'Tính chịu nhiệt, độ cứng và khả năng biến dạng phụ thuộc vào loại polymer và cấu trúc sản phẩm.',

            mechanism:
                'Nhựa nhiệt dẻo phù hợp có thể được phân loại, làm sạch và gia công lại bằng nhiệt trong điều kiện công nghiệp.',

            reason:
                'Dầu mỡ, thức ăn và các polymer không tương thích có thể làm giảm chất lượng tái chế. Dụng cụ dùng nhiều lần giúp giảm phát sinh chất thải tại nguồn.',

            sources: ['polymerScience', 'epaRecycle', 'bank']
        },

        bag: {
            composition:
                'Túi nylon thông dụng thường được làm từ polyethylene (PE), có đơn vị lặp –CH₂–CH₂–. Thành phần cụ thể cần được xác nhận.',

            property:
                'Màng PE nhẹ, mềm, ít thấm nước và dễ bị gió cuốn đi. Túi có thể phân mảnh nhưng không nhanh chóng phân hủy sinh học.',

            mechanism:
                'Màng nhựa sạch có thể được thu hồi bằng dây chuyền phù hợp. Màng mỏng có thể gây vướng trong thiết bị phân loại thông thường.',

            reason:
                'Giảm sử dụng túi dùng một lần là giải pháp ưu tiên vì việc thu gom màng nhựa phân tán và nhiễm bẩn thường gặp nhiều khó khăn.',

            sources: ['polymerScience', 'epaRecycle', 'noaa', 'bank']
        },

        foam: {
            composition:
                'Hộp xốp thường được làm từ polystyrene giãn nở (EPS), có cấu trúc chứa nhiều khoảng khí.',

            property:
                'Các khoảng khí giúp vật liệu nhẹ và cách nhiệt, nhưng xốp dễ vỡ thành những mảnh nhỏ và chiếm nhiều thể tích khi thu gom.',

            mechanism:
                'Một số cơ sở chuyên biệt có thể giảm thể tích và xử lý EPS để thu hồi polystyrene.',

            reason:
                'Khối lượng thấp so với thể tích khiến vận chuyển và thu hồi xốp gặp khó khăn. Hạn chế hộp xốp dùng một lần giúp giảm chất thải phân tán.',

            sources: ['polymerScience', 'epaRecycle', 'bank']
        },

        basin: {
            composition:
                'Thau nhựa và chai dầu gội có thể chứa HDPE, PP hoặc polymer khác, tùy thiết kế và nhà sản xuất.',

            property:
                'HDPE và PP thường có khả năng chống ẩm và độ bền phù hợp với nhiều sản phẩm gia dụng.',

            mechanism:
                'Nhựa cứng phù hợp có thể được phân loại theo polymer, làm sạch, nghiền và tái tạo nguyên liệu.',

            reason:
                'Kéo dài tuổi thọ vật dụng còn sử dụng an toàn giúp giảm nhu cầu sản xuất mới. Bao bì chứa hóa chất không rõ thành phần cần được xử lý riêng.',

            sources: ['polymerScience', 'epaRecycle']
        },

        // 2. GIAY VA CARTON

        newspaper: {
            composition:
                'Giấy báo chứa chủ yếu sợi cellulose, cùng lignin, chất độn và mực in tùy loại giấy.',

            property:
                'Cellulose là polysaccharide có các đơn vị glucose liên kết thành chuỗi. Sợi giấy hút nước và có thể suy giảm độ bền khi ẩm.',

            mechanism:
                'Giấy được đánh tơi trong nước để thu hồi sợi. Tùy quy trình, mực in và tạp chất có thể được loại bỏ trước khi tạo giấy mới.',

            reason:
                'Giữ giấy sạch và khô giúp hạn chế nhiễm bẩn. Tái sử dụng giấy trước khi tái chế giúp khai thác vật liệu hiệu quả hơn.',

            sources: ['paperScience', 'epaRecycle']
        },

        carton: {
            composition:
                'Carton thường được tạo từ các lớp giấy cellulose. Carton sóng có lớp giấy uốn lượn nằm giữa các lớp giấy phẳng.',

            property:
                'Cấu trúc sóng giúp tăng khả năng chịu lực với khối lượng tương đối nhỏ. Độ ẩm làm giảm độ cứng và độ bền của carton.',

            mechanism:
                'Carton phù hợp được đánh tơi để thu hồi sợi, loại tạp chất rồi sử dụng trong quá trình sản xuất giấy hoặc carton mới.',

            reason:
                'Gấp phẳng carton giúp giảm thể tích vận chuyển. Giữ khô và tránh dầu mỡ giúp bảo vệ chất lượng sợi thu hồi.',

            sources: ['paperScience', 'epaRecycle']
        },

        milk: {
            composition:
                'Hộp sữa giấy nhiều lớp thường gồm lớp giấy tạo độ cứng, lớp polymer chống ẩm và có thể có lớp nhôm giúp cản ánh sáng, khí.',

            property:
                'Các lớp vật liệu phối hợp để bảo vệ thực phẩm, nhưng cấu trúc ghép nhiều lớp khiến việc thu hồi khó hơn giấy thông thường.',

            mechanism:
                'Một số dây chuyền chuyên biệt có thể tách sợi giấy khỏi các thành phần polymer và nhôm để tiếp tục xử lý.',

            reason:
                'Không nên mặc định hộp sữa có thể tái chế giống giấy báo. Cần chuyển giao đúng nơi tiếp nhận bao bì nhiều lớp.',

            sources: ['paperScience', 'epaRecycle']
        },

        // 3. CHAT THAI THUC PHAM

        apple: {
            composition:
                'Lõi táo chứa nước, cellulose, pectin, đường và nhiều hợp chất hữu cơ khác.',

            property:
                'Các hợp chất hữu cơ có thể trở thành nguồn dinh dưỡng cho vi sinh vật. Độ ẩm cao tạo điều kiện cho hoạt động phân giải.',

            mechanism:
                'Trong compost hiếu khí, vi sinh vật sử dụng chất hữu cơ, oxy và nước để chuyển hóa nguyên liệu thành chất hữu cơ ổn định hơn.',

            reason:
                'Tách lõi táo khỏi bao bì và phối hợp với vật liệu nâu giúp tạo điều kiện thuận lợi cho quá trình ủ compost có quản lý.',

            sources: ['compost', 'compostScience']
        },

        peel: {
            composition:
                'Vỏ rau củ và trái cây chứa cellulose, hemicellulose, pectin, nước và các chất hữu cơ khác.',

            property:
                'Khả năng phân hủy thay đổi theo cấu trúc mô thực vật, độ ẩm, kích thước và thành phần nguyên liệu.',

            mechanism:
                'Vi sinh vật và enzyme phân giải các hợp chất hữu cơ. Trong điều kiện ủ có oxy và độ ẩm thích hợp, nguyên liệu dần chuyển thành compost.',

            reason:
                'Phân loại vỏ rau củ ngay từ nguồn giúp tránh nhiễm nhựa và tạo nguyên liệu thích hợp cho mô hình ủ hữu cơ.',

            sources: ['compost', 'compostScience']
        },

        food: {
            composition:
                'Thức ăn thừa có thể chứa carbohydrate, protein, lipid, nước, muối và nhiều thành phần khác.',

            property:
                'Thành phần dinh dưỡng và độ ẩm tạo điều kiện cho vi sinh vật phát triển. Khi quản lý không phù hợp, chất thải có thể gây mùi và thu hút sinh vật gây hại.',

            mechanism:
                'Phân hủy hiếu khí cần oxy. Trong môi trường thiếu oxy, một số quá trình phân giải hữu cơ có thể tạo methane.',

            reason:
                'Ưu tiên giảm thức ăn dư thừa. Chỉ đưa nguyên liệu phù hợp vào mô hình compost của trường; thịt, cá, sữa và dầu mỡ cần phương án xử lý thích hợp khác.',

            sources: ['compost', 'compostScience', 'who']
        },

        leaf: {
            composition:
                'Lá khô chứa cellulose, hemicellulose, lignin và các hợp chất hữu cơ thực vật.',

            property:
                'Lá khô tương đối giàu carbon và ít ẩm. Lignin có cấu trúc phức tạp, khó phân giải hơn nhiều loại carbohydrate.',

            mechanism:
                'Trong đống ủ, lá khô bổ sung carbon và có thể tạo khoảng trống giúp không khí lưu thông giữa các nguyên liệu.',

            reason:
                'Phối hợp lá khô với rác rau củ phù hợp giúp cân bằng nguyên liệu nâu và xanh, hạn chế tình trạng đống ủ quá ẩm.',

            sources: ['compost', 'compostScience']
        },

        // 4. KIM LOAI VA THUY TINH

        can: {
            composition:
                'Lon đồ uống thường được làm từ hợp kim nhôm hoặc thép, có thể có lớp phủ bảo vệ bên trong.',

            property:
                'Kim loại có độ bền cơ học và khả năng dẫn nhiệt, dẫn điện. Tính chất cụ thể phụ thuộc loại kim loại và hợp kim.',

            mechanism:
                'Cơ sở tái chế phân loại kim loại, loại tạp chất và xử lý công nghiệp để thu hồi vật liệu cho quá trình sản xuất tiếp theo.',

            reason:
                'Thu hồi kim loại giúp giảm nhu cầu khai thác nguyên liệu mới. Phân loại nhôm và thép phù hợp giúp nâng cao chất lượng vật liệu thu hồi.',

            sources: ['epaRecycle']
        },

        glass: {
            composition:
                'Chai lọ thủy tinh thông dụng thường là thủy tinh soda–lime, chứa chủ yếu silica (SiO₂), cùng các oxide như Na₂O và CaO. Mạng liên kết Si–O có cấu trúc vô định hình.',

            property:
                'Thủy tinh cứng, giòn, ít thấm nước và tương đối ổn định hóa học. Vật liệu không bị phân hủy sinh học giống chất hữu cơ.',

            mechanism:
                'Thủy tinh bao bì phù hợp được phân loại, loại tạp chất, nghiền thành cullet và xử lý nhiệt trong nhà máy để tạo sản phẩm mới.',

            reason:
                'Sử dụng thủy tinh thu hồi giúp giảm nhu cầu nguyên liệu mới. Không trộn tùy tiện với gốm sứ hoặc thủy tinh chịu nhiệt vì chúng có đặc tính xử lý khác nhau. Học sinh không tự thao tác với mảnh vỡ.',

            sources: ['glassScience', 'epaRecycle']
        },

        // 5. RAC NGUY HAI VA KHO TAI CHE

        battery: {
            composition:
                'Pin gồm điện cực, chất điện phân, lớp ngăn cách và vỏ bảo vệ. Thành phần hóa học thay đổi tùy loại pin, chẳng hạn pin kiềm, lithium-ion hoặc ắc quy chì.',

            property:
                'Pin chuyển đổi năng lượng hóa học thành điện năng thông qua phản ứng oxy hóa – khử. Pin đã sử dụng vẫn có thể còn năng lượng và chứa các thành phần gây nguy hiểm.',

            mechanism:
                'Cơ sở chuyên biệt sử dụng quy trình phù hợp với từng loại pin để thu hồi vật liệu và kiểm soát chất nguy hại.',

            reason:
                'Thu gom riêng giúp hạn chế nguy cơ chập điện, cháy và rò rỉ hóa chất. Học sinh chỉ quan sát, nhận diện và báo người phụ trách, không tự tháo pin.',

            sources: ['batteryScience', 'guide', 'who']
        },

        electronics: {
            composition:
                'Thiết bị điện tử có thể chứa polymer, kim loại, bảng mạch và pin. Một số loại bóng đèn huỳnh quang có chứa thủy ngân.',

            property:
                'Đây là nhóm sản phẩm nhiều vật liệu, trong đó có thể tồn tại cả thành phần có giá trị thu hồi và thành phần nguy hại.',

            mechanism:
                'Đơn vị chuyên biệt phân tách và xử lý các thành phần theo cấu tạo sản phẩm và mức độ nguy hiểm.',

            reason:
                'Thu gom riêng giúp hạn chế phát tán chất nguy hại, đồng thời tạo cơ hội thu hồi vật liệu. Không tự tháo, đập hoặc đốt thiết bị.',

            sources: ['guide', 'who', 'batteryScience']
        },

        chemical: {
            composition:
                'Bao bì có thể chứa dư lượng hóa chất. Thành phần chính xác chỉ có thể xác định khi có nhãn và thông tin an toàn phù hợp.',

            property:
                'Tùy thành phần, hóa chất có thể gây kích ứng, ăn mòn, độc hại hoặc phản ứng với chất khác.',

            mechanism:
                'Việc xử lý phải dựa trên nhận diện hóa chất và quy trình chuyên môn của đơn vị có trách nhiệm.',

            reason:
                'Không thể lựa chọn phương án tái chế an toàn khi chưa xác định dư lượng hóa chất. Học sinh không mở, rửa hoặc pha trộn bao bì nghi nguy hại.',

            sources: ['guide', 'who']
        },

        mixed: {
            composition:
                'Túi rác hỗn hợp có thể chứa nhiều loại vật liệu hữu cơ, nhựa, giấy, kim loại hoặc chất nguy hại chưa được xác định.',

            property:
                'Các vật liệu có đặc tính khác nhau. Việc trộn lẫn làm tăng khả năng nhiễm bẩn và giảm hiệu quả thu hồi.',

            mechanism:
                'Hệ thống quản lý chất thải cần nhận diện và phân tách các dòng vật liệu bằng quy trình phù hợp.',

            reason:
                'Phân loại tại nguồn hiệu quả hơn việc để các chất thải nhiễm bẩn lẫn nhau. Không yêu cầu học sinh tự mở túi rác không rõ nguồn gốc.',

            sources: ['law', 'guide', 'who']
        },

        unknown: {
            composition:
                'Chưa có đủ dữ liệu để xác định thành phần hoặc cấu trúc vật liệu.',

            property:
                'Không thể suy luận chính xác tính chất vật lý và hóa học chỉ từ hình ảnh chưa được xác nhận.',

            mechanism:
                'Cần bổ sung thông tin về nhãn, nguồn gốc và tình trạng vật dụng trước khi đề xuất quy trình xử lý.',

            reason:
                'Không đưa ra kết luận khoa học khi thiếu bằng chứng. Ưu tiên an toàn và hỏi người phụ trách.',

            sources: ['guide', 'who']
        }
    };


    function scienceAdviceHTML(x) {

        const s = itemScience[x.id] || itemScience.unknown;

        const cards = [
            ['1. Thành phần và cấu trúc', s.composition],
            ['2. Tính chất vật liệu', s.property],
            ['3. Cơ chế xử lý / tái chế', s.mechanism],
            ['4. Vì sao chọn giải pháp này?', s.reason]
        ];

        return `
            <div style="
                background: #f4f8f3;
                color: #183f31;
                border: 1px solid #d6e5da;
                border-radius: 14px;
                padding: 18px;
                margin: 18px 0;
            ">

                <p class="eyebrow">
                    SCIENCE BEHIND THE SOLUTION
                </p>

                <h2>Cơ sở khoa học của giải pháp</h2>

                <p class="hint">
                    Vận dụng kiến thức về cấu tạo,
                    tính chất và cơ chế biến đổi vật liệu
                    để lựa chọn giải pháp phù hợp.
                </p>

                <div class="form-grid">

                    ${cards.map(([title, content]) => `
                        <div class="library-item">
                            <h3>${esc(title)}</h3>
                            <p>${esc(content)}</p>
                        </div>
                    `).join('')}

                </div>

                <p class="hint">
                    Kiến thức mang tính giáo dục.
                    Thành phần thực tế cần được xác nhận
                    qua nhãn và thông tin sản phẩm.
                    Các quy trình công nghiệp không phải
                    hướng dẫn học sinh tự thực hiện.
                </p>

                <h3>Nguồn khoa học tham khảo</h3>

                ${E.sources(s.sources)}

            </div>
        `;
    }

    // =========================================================
    // 2. HO SO GIAI PHAP
    // =========================================================

    E.solutionAdviceHTML = (x, context = null, decision = null) => {

        const p =
            solutionProfiles[x.group] ||
            solutionProfiles.other;

        const sourceIds = [
            ...p.sources,
            ...(x.sources || [])
        ];

        return `
            <h3>${esc(x.name)}</h3>

            <p>
                <strong>Nhóm:</strong>
                ${esc(p.label)}
            </p>

            ${
                decision
                    ? `
                    <p>
                        <strong>Quyết định phân loại:</strong>
                        ${esc(decision.label)}.
                        ${esc(decision.note)}
                    </p>
                    `
                    : ''
            }

<p>
    <strong>Hành động cho vật dụng này:</strong>
    ${esc(x.action)}
</p>

${scienceAdviceHTML(x)}

<h2>Hướng dẫn xử lý và hành động xanh</h2>

<div class="form-grid">
                <div class="library-item">
                    <h3>1. Giải pháp ưu tiên</h3>
                    <p>${esc(p.priority)}</p>
                </div>

                <div class="library-item">
                    <h3>2. Cách phân loại</h3>
                    <p>${esc(p.sorting)}</p>
                </div>

                <div class="library-item">
                    <h3>3. Chuẩn bị trước khi thu gom</h3>
                    <p>${esc(p.preparation)}</p>
                </div>

                <div class="library-item">
                    <h3>4. Khả năng tái sử dụng</h3>
                    <p>${esc(p.reuse)}</p>
                </div>

                <div class="library-item">
                    <h3>5. Tái chế / thu hồi</h3>
                    <p>${esc(p.recovery)}</p>
                </div>

                <div class="library-item">
                    <h3>6. Không nên làm</h3>
                    <p>${esc(p.avoid)}</p>
                </div>

                <div class="library-item">
                    <h3>7. Giải pháp tại trường</h3>
                    <p>${esc(p.school)}</p>
                </div>

                <div class="library-item">
                    <h3>8. Lưu ý an toàn</h3>
                    <p>${esc(p.safety)}</p>
                </div>

            </div>

            <p class="hint">
                ${
                    context
                        ? (
                            context.ai
                                ? 'Kết quả bắt nguồn từ nhận diện AI và đã được người dùng xác nhận.'
                                : 'Vật dụng đã được người dùng xác nhận thủ công.'
                        )
                        : 'Đang ở chế độ khám phá thủ công. Điều kiện thu gom thực tế cần kiểm tra tại địa phương.'
                }
            </p>

            ${E.sources(sourceIds)}
        `;
    };

    // =========================================================
    // 3. COMPOST LAB
    // =========================================================

    function compost() {

        const ratio =
            +$('compost-ratio').value;

        const moisture =
            $('compost-moisture').value;

        const air =
            $('compost-air').checked;

        const safe =
            $('compost-safe').checked;

        $('compost-ratio-label').textContent =
            ratio + ':1';

        const notes = [];

        if (ratio < 2) {
            notes.push(
                'Vật liệu nâu đang ít. Mức tham khảo cho mô hình là khoảng 2–3 phần nâu cho 1 phần xanh theo thể tích.'
            );
        }

        if (ratio > 3) {
            notes.push(
                'Vật liệu nâu đang khá nhiều. Hãy kiểm tra lại sự cân bằng với vật liệu xanh.'
            );
        }

        if (moisture === 'dry') {
            notes.push(
                'Hỗn hợp quá khô có thể làm hoạt động phân hủy chậm.'
            );
        }

        if (moisture === 'wet') {
            notes.push(
                'Hỗn hợp quá ướt có thể làm giảm thông khí.'
            );
        }

        if (!air) {
            notes.push(
                'Thiếu thông khí. Cần cấu trúc thoáng và đảo trộn phù hợp.'
            );
        }

        if (!safe) {
            notes.push(
                'Không triển khai thật khi nguyên liệu hoặc điều kiện giám sát chưa phù hợp.'
            );
        }

        const result =
            notes.length
                ? notes.join(' ')
                : 'Điều kiện mô phỏng đang ở mức thuận lợi: tỷ lệ nâu : xanh phù hợp, độ ẩm vừa phải và có thông khí.';

        $('compost-result').className =
            'notice ' + (notes.length ? 'warn' : '');

        $('compost-result').textContent =
            result;

        $('compost-art').innerHTML = `
            <svg
                viewBox="0 0 360 205"
                role="img"
                aria-label="Thùng ủ mô phỏng"
            >

                <rect
                    x="92"
                    y="10"
                    width="176"
                    height="17"
                    rx="5"
                    fill="#3e7554"
                />

                <path
                    d="M102 27H258L242 190H118Z"
                    fill="#c9e0ce"
                    stroke="#3e7554"
                    stroke-width="3"
                />

                ${
                    Array.from(
                        { length: 12 },
                        (_, i) => `
                            <path
                                d="
                                    M${106 + i} ${34 + i * 12}
                                    H${254 - i}
                                    L${253 - i} ${46 + i * 12}
                                    H${107 + i}Z
                                "
                                fill="${
                                    i <
                                    Math.round(
                                        12 * ratio / (ratio + 1)
                                    )
                                        ? '#ad8a58'
                                        : '#79a959'
                                }"
                            />
                        `
                    ).join('')
                }

                ${
                    air
                        ? [55, 85, 115, 145]
                            .map(
                                y => `
                                <circle
                                    cx="109"
                                    cy="${y}"
                                    r="3"
                                    fill="#3e7554"
                                />

                                <path
                                    d="M62 ${y}h36l-7 -5m7 5l-7 5"
                                    stroke="#6398ad"
                                    stroke-width="2"
                                    fill="none"
                                />
                            `
                            )
                            .join('')
                        : ''
                }

                <text
                    x="180"
                    y="201"
                    text-anchor="middle"
                    font-size="11"
                    fill="#315a47"
                >
                    Mô hình tỷ lệ theo thể tích
                </text>

            </svg>
        `;

        return {
            ratio,

            moisture:
                $('compost-moisture')
                    .selectedOptions[0]
                    .text,

            air,
            safe,
            result,

            limit:
                'Mô phỏng định tính; không dự báo chính xác thời gian tạo compost.'
        };
    }

    E.on(
        [
            'compost-ratio',
            'compost-moisture',
            'compost-air',
            'compost-safe'
        ],
        'input',
        compost
    );

    $('compost-save').onclick =
        () =>
            E.record(
                'compost',
                'Thiết kế thùng ủ',
                compost(),
                ['compost']
            );

    // =========================================================
    // 4. NHA MAY TAI CHE AO
    // =========================================================

    const factoryData = {

        plastic: {
            steps: [
                'Thu gom',
                'Phân loại',
                'Làm sạch',
                'Nghiền',
                'Xử lý vật liệu',
                'Sản phẩm mới'
            ],

            note:
                'Quy trình được giản lược. Không phải mọi loại nhựa đều được xử lý bằng cùng một dây chuyền.'
        },

        paper: {
            steps: [
                'Thu gom',
                'Phân loại',
                'Tạo bột giấy',
                'Loại tạp chất',
                'Tạo tờ giấy',
                'Sản phẩm mới'
            ],

            note:
                'Giấy phủ lớp đặc biệt, bao bì nhiều lớp hoặc giấy nhiễm bẩn có thể cần quy trình khác.'
        },

        metal: {
            steps: [
                'Thu gom',
                'Phân loại kim loại',
                'Loại tạp chất',
                'Xử lý công nghiệp',
                'Tạo vật liệu mới',
                'Sản phẩm mới'
            ],

            note:
                'Đây là mô hình giáo dục giản lược, không phải hướng dẫn vận hành thiết bị công nghiệp.'
        },

        glass: {
            steps: [
                'Thu gom',
                'Phân loại',
                'Loại tạp chất',
                'Nghiền vật liệu',
                'Xử lý nhiệt công nghiệp',
                'Sản phẩm thủy tinh mới'
            ],

            note:
                'Không thao tác với thủy tinh vỡ trong hoạt động học sinh.'
        }
    };

    let order = [];

    function factory() {

        const data =
            factoryData[
                $('factory-type').value
            ];

        const seq =
            data.steps;

        $('factory-options').innerHTML =
            '';

        [...seq]
            .reverse()
            .forEach(step => {

                const b =
                    document.createElement(
                        'button'
                    );

                b.className =
                    'btn small';

                b.textContent =
                    step;

                b.disabled =
                    order.includes(step);

                b.onclick =
                    () => {

                        order.push(step);

                        factory();
                    };

                $('factory-options')
                    .append(b);
            });

        $('factory-order').innerHTML =
            order
                .map(
                    (s, i) =>
                        `<span>${i + 1}. ${esc(s)}</span>`
                )
                .join('');
    }

    function reset() {

        order = [];

        factory();

        $('factory-result').className =
            'notice';

        $('factory-result').textContent =
            'Chọn các công đoạn theo thứ tự bạn cho là phù hợp.';
    }

    $('factory-type').onchange =
        reset;

    $('factory-reset').onclick =
        reset;

    $('factory-check').onclick =
        () => {

            const data =
                factoryData[
                    $('factory-type').value
                ];

            const seq =
                data.steps;

            if (
                order.length !==
                seq.length
            ) {

                $('factory-result').className =
                    'notice warn';

                $('factory-result').textContent =
                    'Bạn chưa chọn đủ các công đoạn.';

                return;
            }

            const correct =
                seq.every(
                    (step, i) =>
                        step === order[i]
                );

            if (correct) {

                $('factory-result').className =
                    'notice';

                $('factory-result').textContent =
                    'Đúng trình tự mô phỏng. ' +
                    data.note;

                E.record(
                    'factory',

                    'Dây chuyền ' +
                        $('factory-type')
                            .selectedOptions[0]
                            .text,

                    {
                        order: [...order],
                        note: data.note
                    },

                    ['epaRecycle']
                );

            } else {

                $('factory-result').className =
                    'notice warn';

                $('factory-result').textContent =
                    'Chưa đúng. Gợi ý: trước khi xử lý vật liệu, cần thu gom, phân loại và loại tạp chất phù hợp.';
            }
        };

    // =========================================================
    // 5. THU THACH THIET KE STEM
    // =========================================================

    const designChallenges = [

        {
            id: 'plastic-canteen',

            title:
                'Giảm rác nhựa dùng một lần tại căn tin',

            prompt:
                'Căn tin trường phát sinh nhiều ly và ống hút nhựa dùng một lần mỗi ngày. Hãy thiết kế một phương án giúp giảm lượng rác này nhưng vẫn đảm bảo vệ sinh, thuận tiện và khả thi trong trường học.',

            source:
                'bank'
        },

        {
            id: 'food-waste',

            title:
                'Giảm lãng phí thực phẩm tại căn tin',

            prompt:
                'Sau giờ ăn trưa, căn tin trường thường còn nhiều cơm, rau và thức ăn thừa. Hãy thiết kế một giải pháp giúp giảm lượng thực phẩm bị bỏ đi và tổ chức thu gom phần hữu cơ còn lại phù hợp.',

            source:
                'compost'
        },

        {
            id: 'paper-classroom',

            title:
                'Giảm lãng phí giấy trong lớp học',

            prompt:
                'Lớp học sử dụng nhiều giấy in một mặt, giấy nháp và tài liệu chỉ dùng một lần. Hãy thiết kế một phương án giúp giảm lượng giấy tiêu thụ và tăng khả năng tái sử dụng hoặc thu hồi giấy sạch.',

            source:
                'epaRecycle'
        },

        {
            id: 'metal-glass-event',

            title:
                'Thu gom lon và chai sau sự kiện trường',

            prompt:
                'Sau một hoạt động ngoại khóa, sân trường xuất hiện nhiều lon nước và chai thủy tinh. Hãy thiết kế một hệ thống thu gom giúp phân loại đúng, thuận tiện cho học sinh và hạn chế nguy cơ từ vật sắc hoặc chai vỡ.',

            source:
                'epaRecycle'
        },

        {
            id: 'hazard-school',

            title:
                'Thu gom pin và rác điện tử nhỏ an toàn',

            prompt:
                'Trong trường có pin cũ, bóng đèn và một số thiết bị điện tử nhỏ nhưng chưa có điểm thu gom riêng. Hãy thiết kế một giải pháp thu gom an toàn, tránh để các vật này bị bỏ chung với rác sinh hoạt.',

            source:
                'guide'
        }
    ];

    let designChallengeIndex = 0;

    function renderDesignChallenge(resetForm = false) {

        const challenge =
            designChallenges[
                designChallengeIndex
            ];

        $('design-challenge-title').textContent =
            challenge.title;

        $('design-challenge-text').textContent =
            challenge.prompt;

        $('design-challenge-count').textContent =
            `Thử thách ${designChallengeIndex + 1} / ${designChallenges.length}`;

        if (resetForm) {

            $('design-plan').value = '';

            $('design-test').value = '';

            [
                'design-reduce',
                'design-safe',
                'design-feasible',
                'design-measure'
            ].forEach(
                id => {
                    $(id).checked = false;
                }
            );

            $('design-result').className =
                'notice';

            $('design-result').textContent =
                'Viết phương án, xác định tiêu chí kiểm thử và đánh giá theo bốn tiêu chí trên.';
        }
    }

    $('design-change').onclick =
        () => {

            designChallengeIndex =
                (
                    designChallengeIndex + 1
                )
                %
                designChallenges.length;

            renderDesignChallenge(true);
        };

    $('design-save').onclick =
        () => {

            const challenge =
                designChallenges[
                    designChallengeIndex
                ];

            const plan =
                $('design-plan')
                    .value
                    .trim();

            const test =
                $('design-test')
                    .value
                    .trim();

            if (!plan || !test) {

                return E.toast(
                    'Điền phương án và tiêu chí kiểm thử.'
                );
            }

            const checks = [

                [
                    'design-reduce',
                    'giảm phát sinh'
                ],

                [
                    'design-safe',
                    'vệ sinh và an toàn'
                ],

                [
                    'design-feasible',
                    'tính khả thi'
                ],

                [
                    'design-measure',
                    'khả năng đo lường'
                ]
            ];

            const selected =
                checks
                    .filter(
                        ([id]) =>
                            $(id).checked
                    )
                    .map(
                        ([, label]) =>
                            label
                    );

            const missing =
                checks
                    .filter(
                        ([id]) =>
                            !$(id).checked
                    )
                    .map(
                        ([, label]) =>
                            label
                    );

            $('design-result').className =
                'notice ' +
                (
                    missing.length
                        ? 'warn'
                        : ''
                );

            if (missing.length) {

                $('design-result').innerHTML =
                    `
                        Phương án đã xét
                        <strong>${selected.length}/4</strong>
                        tiêu chí.
                        Hãy cân nhắc thêm:
                        <strong>${esc(missing.join(', '))}</strong>.
                    `;

            } else {

                $('design-result').innerHTML =
                    `
                        Phương án đã xem xét đủ
                        <strong>4/4 tiêu chí</strong>:
                        giảm phát sinh,
                        vệ sinh và an toàn,
                        tính khả thi
                        và khả năng đo lường.
                    `;
            }

            E.record(
                'design',

                'Thiết kế giải pháp – ' +
                    challenge.title,

                {
                    challengeId:
                        challenge.id,

                    challenge:
                        challenge.title,

                    situation:
                        challenge.prompt,

                    plan,

                    test,

                    criteria:
                        selected,

                    missing
                },

                [
                    challenge.source
                ]
            );

            E.toast(
                'Đã lưu phương án thiết kế.'
            );
        };

    // =========================================================
    // KHOI TAO
    // =========================================================

    renderDesignChallenge();

    compost();

    reset();

})();
