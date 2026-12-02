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
            label: 'Giấy và bìa carton',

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
            label: 'Kim loại và thủy tinh',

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
            label: 'Rác nguy hại và rác khó tái chế khác',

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

    const s = x.id.startsWith('group_')

    ? {

        composition: [
            x.composition,
            x.structure
        ].filter(Boolean).join(' '),

        property: [
            x.physical,
            x.chemical
        ].filter(Boolean).join(' '),

        mechanism:
            x.recovery ||
            x.mechanism ||
            'Cần xác định vật liệu cụ thể.',

        reason: [
            x.action,
            x.check
        ].filter(Boolean).join(' '),

        sources: x.sources || []

    }

    : (
        itemScience[x.id] ||
        itemScience.unknown
    );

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
                    VẬN DỤNG KIẾN THỨC KHOA HỌC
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
        context.confirmed

            ? (
                context.ai

                    ? 'Kết quả bắt nguồn từ nhận diện AI và đã được người dùng xác nhận.'

                    : 'Vật dụng đã được người dùng xác nhận thủ công.'
            )

            : (
                context.ai

                    ? 'Đang khám phá theo dự đoán AI. Kết quả chưa được người dùng xác nhận.'

                    : 'Đang khám phá theo lựa chọn từ EcoScan, chưa được xác nhận.'
            )
    )

    : 'Đang khám phá vật dụng minh họa hoặc lựa chọn thủ công. Điều kiện thu gom thực tế cần kiểm tra tại địa phương.'
                }
            </p>

            ${E.sources(sourceIds)}
        `;
    };


    // =========================================================
    // 3. COMPOST LAB
    // =========================================================

    let compostTrial = null;

    function drawCompost(ratio, air, finished = false) {

        const brownHeight = 145 * ratio / (ratio + 1);

        $('compost-art').innerHTML = `
            <svg viewBox="0 0 360 250"
                role="img"
                aria-label="Mo hinh thung u compost">

                <defs>
                    <clipPath id="compost-bin-clip">
                        <path d="M106 45H254L239 208H121Z"/>
                    </clipPath>
                </defs>

                <rect x="92" y="18" width="176" height="17"
                    rx="5" fill="#396e54"/>

                <path d="M100 36H260L246 217H114Z"
                    fill="#d6e8d6"
                    stroke="#396e54"
                    stroke-width="3"/>

                <g clip-path="url(#compost-bin-clip)">

                    ${
                        finished
                        ? `
                            <rect x="100" y="70"
                                width="160" height="140"
                                fill="#68513c"/>
                        `
                        : `
                            <rect x="100" y="55"
                                width="160" height="153"
                                fill="#79a959"/>

                            <rect x="100" y="55"
                                width="160"
                                height="${brownHeight}"
                                fill="#ad8a58"/>
                        `
                    }

                    ${
                        Array.from(
                            { length: 35 },
                            (_, i) => `
                                <path
                                    d="M${125 + i * 37 % 105}
                                    ${65 + i * 19 % 130}
                                    l7 3 -4 5Z"
                                    fill="${finished
                                        ? '#b29b78'
                                        : i % 2
                                            ? '#d0b484'
                                            : '#54793f'}"
                                    opacity=".85"
                                />
                            `
                        ).join('')
                    }

                </g>

                ${
                    air
                    ? [65, 105, 145, 185].map(y => `
                        <path
                            d="M48 ${y}H106
                               m-9 -6 9 6 -9 6"
                            fill="none"
                            stroke="#6398ad"
                            stroke-width="3"/>
                    `).join('')
                    : ''
                }

                <text x="180" y="238"
                    text-anchor="middle"
                    font-size="11"
                    fill="#315a47">

                    ${finished
                        ? 'Minh hoa compost sau khi u chin'
                        : 'Hon hop nguyen lieu ban dau'}

                </text>

            </svg>
        `;
    }


    function compost() {

        const ratio = Number($('compost-ratio').value);

        const air = $('compost-air').checked;

        $('compost-ratio-label').textContent =
            ratio + ':1';

        drawCompost(ratio, air);

        compostTrial = null;

        $('compost-result').className = 'notice';

        $('compost-result').textContent =
            'Điều kiện đã thay đổi. Hãy chạy mô phỏng để quan sát kết quả.';

        $('compost-stages').innerHTML = '';

        $('compost-saved').textContent = '';

        $('compost-save').disabled = true;
    }


    function runCompost() {

        const ratio = Number($('compost-ratio').value);

        const moisture = $('compost-moisture').value;

        const air = $('compost-air').checked;

        const safe = $('compost-safe').checked;

        const hypothesis =
            $('compost-hypothesis').value.trim();

        const problems = [];

        if (ratio < 2) {
            problems.push(
                'Ít vật liệu nâu: cần kiểm tra nguồn carbon và khả năng thông khí.'
            );
        }

        if (ratio > 3) {
            problems.push(
                'Nhiều vật liệu nâu: cần kiểm tra sự cân bằng với nguồn nitrogen.'
            );
        }

        if (moisture === 'dry') {
            problems.push(
                'Thiếu nước làm hạn chế hoạt động của vi sinh vật.'
            );
        }

        if (moisture === 'wet') {
            problems.push(
                'Quá nhiều nước làm giảm khoảng trống chứa oxy.'
            );
        }

        if (!air) {
            problems.push(
                'Thiếu oxy làm hạn chế quá trình phân giải hiếu khí và có thể gây mùi.'
            );
        }

        if (!safe) {
            problems.push(
                'Nguyên liệu hoặc điều kiện giám sát chưa đảm bảo an toàn.'
            );
        }

        const suitable = problems.length === 0;

        const result = suitable
            ? 'Điều kiện mô phỏng thuận lợi cho quá trình ủ hiếu khí.'
            : 'Điều kiện chưa phù hợp theo quy tắc của mô hình.';

        $('compost-result').className =
            'notice ' + (suitable ? '' : 'warn');

        $('compost-result').innerHTML = `
            <h3>${esc(result)}</h3>

            ${
                suitable
                ? `
                    <p>
                        Vi sinh vật có nguồn carbon,
                        nitrogen, nước và oxy phù hợp
                        để phân giải chất hữu cơ.
                    </p>
                `
                : `
                    <ul>
                        ${problems.map(p =>
                            `<li>${esc(p)}</li>`
                        ).join('')}
                    </ul>
                `
            }

            <p class="hint">
                Đây là đánh giá định tính,
                không xác nhận compost thực tế đã hoàn thành.
            </p>
        `;

        if (suitable) {

            const stages = [
                [
                    '🌿 Chuẩn bị',
                    'Phối hợp nguyên liệu nâu và xanh.'
                ],
                [
                    '🦠 Phân giải',
                    'Vi sinh vật chuyển hóa chất hữu cơ và giải phóng nhiệt.'
                ],
                [
                    '🍂 Ổn định',
                    'Hoạt động phân giải giảm dần khi nguyên liệu dễ phân hủy được sử dụng.'
                ],
                [
                    '🌱 Ủ chín',
                    'Compost tiếp tục ổn định trước khi được sử dụng phù hợp.'
                ]
            ];

            $('compost-stages').innerHTML =
                stages.map(([title, note]) => `
                    <div class="library-item">
                        <h3>${esc(title)}</h3>
                        <p>${esc(note)}</p>
                    </div>
                `).join('');

        } else {

            $('compost-stages').innerHTML = `
                <div class="library-item">
                    <h3>Điều chỉnh điều kiện</h3>
                    <p>
                        Thay đổi các yếu tố chưa phù hợp
                        rồi chạy mô phỏng lại để so sánh.
                    </p>
                </div>
            `;
        }

        drawCompost(ratio, air, suitable);

        compostTrial = {
            ratio,
            moisture,
            air,
            safe,
            hypothesis,
            suitable,
            problems,
            result,
            limit: 'Mô phỏng định tính'
        };

        $('compost-save').disabled = false;
    }


    E.on(
        [
            'compost-ratio',
            'compost-moisture',
            'compost-air',
            'compost-safe',
            'compost-hypothesis'
        ],
        'input',
        compost
    );

    $('compost-run').onclick = runCompost;

    $('compost-save').onclick = () => {

        if (!compostTrial) {

            return E.toast(
                'Hãy chạy mô phỏng trước.'
            );
        }

        E.record(
            'compost',
            'Thực nghiệm ủ phân hữu cơ',
            compostTrial,
            ['compost']
        );

        $('compost-saved').textContent =
            '✓ Đã lưu kết quả thực nghiệm.';

        $('compost-save').disabled = true;
    };


    // =========================================================
    // 4. NHA MAY TAI CHE AO
    // =========================================================

    const factoryData = {

        plastic: {

            intro:
                'Khám phá cách nhựa phù hợp được thu hồi và chuyển thành nguyên liệu mới.',

            product:
                'Hạt nhựa tái chế, chậu cây hoặc các sản phẩm nhựa phù hợp.',

            icon: '♻️',

            steps: [

                ['📦', 'Thu gom',
                    'Tập hợp vật liệu nhựa đã qua sử dụng.'],

                ['🔍', 'Phân loại polymer',
                    'Tách những loại nhựa khác nhau để giảm vật liệu không tương thích.'],

                ['💧', 'Làm sạch',
                    'Loại bỏ cặn bẩn và tạp chất phù hợp.'],

                ['⚙️', 'Nghiền',
                    'Giảm kích thước vật liệu thành các mảnh nhỏ.'],

                ['🏭', 'Gia công nhiệt',
                    'Xử lý nhựa nhiệt dẻo phù hợp trong điều kiện công nghiệp.'],

                ['🪴', 'Sản phẩm mới',
                    'Chuyển nguyên liệu thu hồi thành sản phẩm mới.']
            ]
        },

        paper: {

            intro:
                'Khám phá cách thu hồi sợi cellulose từ giấy và carton.',

            product:
                'Giấy tái chế, bìa carton và bao bì giấy.',

            icon: '📚',

            steps: [

                ['📦', 'Thu gom',
                    'Tập hợp giấy và carton phù hợp.'],

                ['🔍', 'Phân loại',
                    'Tách các loại giấy và loại bỏ vật liệu không phù hợp.'],

                ['💧', 'Tạo bột giấy',
                    'Đánh tơi giấy trong nước để thu hồi sợi cellulose.'],

                ['⚙️', 'Loại tạp chất',
                    'Sàng lọc vật liệu và tạp chất theo quy trình.'],

                ['📄', 'Tạo tờ giấy',
                    'Phân bố sợi, ép và làm khô giấy.'],

                ['📚', 'Sản phẩm mới',
                    'Sử dụng giấy thu hồi để sản xuất sản phẩm giấy mới.']
            ]
        },

        metal: {

            intro:
                'Khám phá cách thu hồi nhôm, thép và các kim loại phù hợp.',

            product:
                'Phôi kim loại, tấm kim loại hoặc các sản phẩm công nghiệp.',

            icon: '🥫',

            steps: [

                ['📦', 'Thu gom',
                    'Tập hợp vật liệu kim loại phù hợp.'],

                ['🧲', 'Phân loại kim loại',
                    'Tách các loại kim loại bằng phương pháp phù hợp, như dùng nam châm với vật liệu có từ tính.'],

                ['🔍', 'Loại tạp chất',
                    'Loại bỏ những thành phần không phù hợp.'],

                ['🏭', 'Nấu luyện',
                    'Xử lý kim loại bằng quy trình nhiệt công nghiệp phù hợp.'],

                ['⚙️', 'Tạo phôi',
                    'Tạo nguyên liệu kim loại phục vụ gia công.'],

                ['🥫', 'Sản phẩm mới',
                    'Chuyển vật liệu thu hồi thành sản phẩm phù hợp.']
            ]
        },

        glass: {

            intro:
                'Khám phá quá trình thu hồi thủy tinh từ chai lọ phù hợp.',

            product:
                'Chai lọ hoặc các sản phẩm thủy tinh phù hợp.',

            icon: '🍾',

            steps: [

                ['📦', 'Thu gom',
                    'Tập hợp chai lọ thủy tinh được tiếp nhận.'],

                ['🔍', 'Phân loại',
                    'Phân loại thủy tinh theo yêu cầu của cơ sở xử lý.'],

                ['🧹', 'Loại tạp chất',
                    'Tách gốm sứ, kim loại và các vật liệu không tương thích.'],

                ['⚙️', 'Nghiền',
                    'Tạo mảnh thủy tinh thu hồi trong nhà máy.'],

                ['🏭', 'Nấu chảy',
                    'Xử lý nhiệt để tạo hỗn hợp thủy tinh nóng chảy.'],

                ['🍾', 'Tạo hình',
                    'Tạo hình và làm nguội có kiểm soát để sản xuất sản phẩm mới.']
            ]
        }
    };


    let order = [];

    let shuffled = [];

    let factoryRecorded = false;


    function shuffleSteps(length) {

        const list =
            Array.from({ length }, (_, i) => i);

        for (let i = list.length - 1; i > 0; i--) {

            const j =
                Math.floor(Math.random() * (i + 1));

            [list[i], list[j]] =
                [list[j], list[i]];
        }

        if (list.every((n, i) => n === i)) {
            list.reverse();
        }

        return list;
    }


    function factory() {

        const data =
            factoryData[$('factory-type').value];

        const steps = data.steps;

        $('factory-intro').textContent =
            data.intro;

        $('factory-progress').textContent =
            `Đã chọn ${order.length}/${steps.length} công đoạn`;

        $('factory-options').innerHTML = '';

        shuffled.forEach(index => {

            const step = steps[index];

            const button =
                document.createElement('button');

            button.type = 'button';

            button.className = 'btn';

            button.style.minHeight = '75px';

            button.innerHTML = `
                <span style="font-size:24px">
                    ${esc(step[0])}
                </span>

                <span>${esc(step[1])}</span>
            `;

            button.disabled = order.includes(index);

            button.onclick = () => {

                order.push(index);

                clearFactoryFeedback();

                factory();
            };

            $('factory-options').append(button);
        });

        $('factory-order').innerHTML =
            order.length
                ? order.map((index, i) => `
                    <span>
                        ${i + 1}.
                        ${esc(steps[index][0])}
                        ${esc(steps[index][1])}
                    </span>
                `).join('')
                : '<p>Chọn công đoạn đầu tiên.</p>';

        $('factory-check').disabled =
            order.length !== steps.length;

        $('factory-undo').disabled =
            !order.length;
    }


    function clearFactoryFeedback() {

        $('factory-result').className = 'notice';

        $('factory-result').textContent =
            'Hoàn thành dây chuyền để xem kết quả.';

        $('factory-explanation').innerHTML = '';

        $('factory-product').innerHTML = '';
    }


    function reset() {

        order = [];

        factoryRecorded = false;

        const data =
            factoryData[$('factory-type').value];

        shuffled =
            shuffleSteps(data.steps.length);

        clearFactoryFeedback();

        factory();
    }


    $('factory-type').onchange = reset;

    $('factory-reset').onclick = reset;

    $('factory-undo').onclick = () => {

        order.pop();

        clearFactoryFeedback();

        factory();
    };


    $('factory-check').onclick = () => {

        const data =
            factoryData[$('factory-type').value];

        const steps = data.steps;

        if (order.length !== steps.length) {

            return E.toast(
                'Hãy chọn đủ công đoạn.'
            );
        }

        const correctCount =
            order.filter((n, i) => n === i).length;

        const correct =
            correctCount === steps.length;

        $('factory-result').className =
            'notice ' + (correct ? '' : 'warn');

        if (!correct) {

            const firstError =
                order.findIndex((n, i) => n !== i);

            $('factory-result').innerHTML = `
                <h3>
                    ${correctCount}/${steps.length}
                    công đoạn đúng vị trí
                </h3>

                <p>
                    Hãy xem lại công đoạn số
                    ${firstError + 1}.
                    Sử dụng Hoàn tác hoặc Làm lại để điều chỉnh.
                </p>
            `;

            $('factory-explanation').innerHTML =
                order.map((n, i) => `
                    <p>
                        ${n === i ? '✓' : '✗'}
                        ${i + 1}. ${esc(steps[n][1])}
                    </p>
                `).join('');

            $('factory-product').innerHTML = '';

            return;
        }

        $('factory-result').innerHTML = `
            <h3>✓ Hoàn thành dây chuyền!</h3>

            <p>
                Em đã sắp xếp đúng toàn bộ
                ${steps.length} công đoạn.
            </p>
        `;

        $('factory-explanation').innerHTML = `
            <h3>Cơ sở khoa học của từng công đoạn</h3>

            <div class="form-grid">

                ${steps.map((step, i) => `
                    <div class="library-item">
                        <h3>
                            ${i + 1}.
                            ${esc(step[0])}
                            ${esc(step[1])}
                        </h3>

                        <p>${esc(step[2])}</p>
                    </div>
                `).join('')}

            </div>
        `;

        $('factory-product').innerHTML = `
            <div class="library-item"
                style="margin-top:16px;text-align:center">

                <p style="font-size:48px">
                    ${esc(data.icon)}
                </p>

                <h3>Sản phẩm đầu ra</h3>

                <p>${esc(data.product)}</p>

                <p class="hint">
                    Sản phẩm minh họa.
                    Đầu ra thực tế phụ thuộc chất lượng vật liệu
                    và công nghệ của cơ sở tái chế.
                </p>

                ${E.sources(['epaRecycle'])}

            </div>
        `;

        if (!factoryRecorded) {

            E.record(
                'factory',
                'Hoàn thành dây chuyền ' +
                    $('factory-type')
                        .selectedOptions[0].text,
                {
                    material: $('factory-type').value,
                    order: order.map(i => steps[i][1]),
                    product: data.product
                },
                ['epaRecycle']
            );

            factoryRecorded = true;
        }
    };

    // =========================================================
    // 5. THU THACH THIET KE STEM
    // =========================================================

    const designChallenges = [

        // NHOM 1: CHAT THAI THUC PHAM

        {
            title: 'Giảm lãng phí thực phẩm tại căn tin',

            prompt:
                'Sau giờ ăn trưa, căn tin trường còn nhiều thức ăn thừa. Hãy thiết kế giải pháp giảm lượng thực phẩm bị bỏ đi và xây dựng cách đo lường hiệu quả.'
        },

        {
            title: 'Tận dụng vỏ rau củ và trái cây',

            prompt:
                'Căn tin phát sinh nhiều vỏ rau củ và trái cây mỗi ngày. Hãy thiết kế phương án thu gom và tận dụng chất thải hữu cơ phù hợp với điều kiện của trường.'
        },

        {
            title: 'Biến lá cây khô thành tài nguyên',

            prompt:
                'Sân trường có nhiều lá cây khô sau mỗi ngày vệ sinh. Hãy đề xuất cách tận dụng lá cây thay vì đốt hoặc bỏ chung với rác sinh hoạt.'
        },

        {
            title: 'Thiết kế điểm thu gom rác hữu cơ',

            prompt:
                'Rác thực phẩm tại trường thường bị bỏ chung với bao bì nhựa. Hãy thiết kế điểm thu gom giúp hạn chế nhiễm bẩn, mùi hôi và côn trùng.'
        },


        // NHOM 2: RAC NHUA

        {
            title: 'Giảm rác nhựa dùng một lần tại căn tin',

            prompt:
                'Căn tin trường phát sinh nhiều ly và ống hút nhựa dùng một lần. Hãy thiết kế phương án giảm lượng rác này nhưng vẫn đảm bảo vệ sinh và thuận tiện.'
        },

        {
            title: 'Thay thế túi nylon dùng một lần',

            prompt:
                'Học sinh thường sử dụng túi nylon khi mua đồ ăn sáng. Hãy đề xuất một giải pháp thay thế phù hợp, có chi phí hợp lý và dễ triển khai.'
        },

        {
            title: 'Thiết kế hệ thống thu hồi chai nhựa',

            prompt:
                'Nhiều chai nhựa sau khi sử dụng bị bỏ vào thùng rác hỗn hợp. Hãy thiết kế hệ thống thu hồi chai nhựa phù hợp với điều kiện tiếp nhận của đơn vị tái chế.'
        },

        {
            title: 'Giảm hộp xốp trong trường học',

            prompt:
                'Một số hàng quán sử dụng hộp xốp để đựng thức ăn. Hãy thiết kế phương án giảm sử dụng hộp xốp, cân nhắc tính an toàn, chi phí và tác động môi trường.'
        },


        // NHOM 3: GIAY VA BIA CARTON

        {
            title: 'Giảm lãng phí giấy trong lớp học',

            prompt:
                'Lớp học sử dụng nhiều giấy in một mặt và tài liệu chỉ dùng một lần. Hãy thiết kế phương án giảm lượng giấy tiêu thụ và tăng khả năng tái sử dụng.'
        },

        {
            title: 'Tận dụng bìa carton đã qua sử dụng',

            prompt:
                'Nhà trường nhận được nhiều hộp carton từ các đơn hàng. Hãy thiết kế một sản phẩm hữu ích từ carton sạch hoặc phương án thu hồi phù hợp.'
        },

        {
            title: 'Thu gom hộp sữa giấy nhiều lớp',

            prompt:
                'Sau giờ ra chơi, nhiều hộp sữa giấy bị bỏ chung với rác thực phẩm. Hãy thiết kế cách thu gom phù hợp với đặc điểm cấu tạo nhiều lớp của loại bao bì này.'
        },

        {
            title: 'Xây dựng góc giấy tái sử dụng',

            prompt:
                'Nhiều giấy nháp còn sử dụng được nhưng bị vứt bỏ. Hãy thiết kế một góc giấy tái sử dụng trong lớp và đề xuất cách đánh giá hiệu quả.'
        },


        // NHOM 4: KIM LOAI VA THUY TINH

        {
            title: 'Thu gom lon nước sau sự kiện',

            prompt:
                'Sau một sự kiện thể thao, sân trường xuất hiện nhiều lon nước đã sử dụng. Hãy thiết kế phương án thu gom và chuyển giao tái chế an toàn.'
        },

        {
            title: 'Thu hồi chai lọ thủy tinh an toàn',

            prompt:
                'Một số chai lọ thủy tinh bị bỏ chung với rác thông thường. Hãy thiết kế hệ thống thu gom riêng để giảm nguy cơ vỡ và hỗ trợ thu hồi vật liệu.'
        },

        {
            title: 'Phân loại kim loại và thủy tinh',

            prompt:
                'Lon kim loại và chai thủy tinh thường được thu gom chung. Hãy đề xuất cách phân loại phù hợp dựa trên sự khác biệt về tính chất vật liệu.'
        },

        {
            title: 'Thiết kế sự kiện ít rác bao bì',

            prompt:
                'Trường chuẩn bị tổ chức một ngày hội có nhiều gian hàng đồ uống. Hãy xây dựng phương án giảm phát sinh lon, chai và tổ chức thu hồi bao bì an toàn.'
        },


        // NHOM 5: RAC NGUY HAI VA KHO TAI CHE

        {
            title: 'Xây dựng điểm thu gom pin cũ',

            prompt:
                'Nhiều học sinh bỏ pin đã sử dụng vào thùng rác thông thường. Hãy thiết kế hệ thống thu gom chuyên biệt do người có trách nhiệm quản lý.'
        },

        {
            title: 'Quản lý thiết bị điện tử hỏng',

            prompt:
                'Nhà trường có nhiều dây cáp, chuột máy tính và thiết bị điện tử không còn sử dụng. Hãy đề xuất phương án kiểm kê và chuyển giao cho đơn vị tiếp nhận phù hợp.'
        },

        {
            title: 'Xử lý bóng đèn hỏng an toàn',

            prompt:
                'Một số bóng đèn trong trường đã hỏng. Hãy xây dựng phương án báo cáo, cách ly khu vực có nguy cơ và chuyển giao cho người phụ trách. Học sinh không trực tiếp xử lý bóng đèn.'
        },

        {
            title: 'Ngăn chất thải nguy hại lẫn vào rác thường',

            prompt:
                'Bao bì còn hóa chất, pin cũ và các vật dụng không xác định đôi khi bị bỏ chung với rác sinh hoạt. Hãy thiết kế hệ thống nhận diện, cảnh báo và hướng dẫn báo người phụ trách.'
        }

    ];


    // =========================================================
    // QUAN LY NGAN HANG THU THACH
    // =========================================================

    let challengeQueue = [];

    let currentChallenge = null;


    function shuffleChallenges() {

        const list = [...designChallenges];

        for (let i = list.length - 1; i > 0; i--) {

            const j =
                Math.floor(Math.random() * (i + 1));

            [list[i], list[j]] =
                [list[j], list[i]];
        }

        // Tranh lap lai ngay khi bat dau vong moi

        if (
            currentChallenge &&
            list[0] === currentChallenge &&
            list.length > 1
        ) {

            [list[0], list[1]] =
                [list[1], list[0]];
        }

        return list;
    }


    // =========================================================
    // CAC TIEU CHI TU DANH GIA
    // =========================================================

    const designChecks = [

        [
            'design-reduce',
            'giảm lượng rác phát sinh'
        ],

        [
            'design-safe',
            'vệ sinh và an toàn'
        ],

        [
            'design-feasible',
            'tính khả thi trong trường học'
        ],

        [
            'design-measure',
            'khả năng đo lường hiệu quả'
        ]

    ];


    function evaluateDesign() {

        const plan =
            $('design-plan').value.trim();

        const test =
            $('design-test').value.trim();

        const selected =
            designChecks.filter(
                ([id]) => $(id).checked
            );

        const missing =
            designChecks.filter(
                ([id]) => !$(id).checked
            );

        const result = $('design-result');

        if (!plan || !test) {

            result.className = 'notice';

            result.textContent =
                'Hãy mô tả phương án và xác định cách kiểm thử trước khi hoàn thành phần tự đánh giá.';

            return;
        }

        if (missing.length) {

            result.className = 'notice warn';

            result.innerHTML = `

                <h3>
                    Đã tự đánh giá ${selected.length}/4 tiêu chí
                </h3>

                <p>Em hãy tiếp tục cân nhắc:</p>

                <ul>

                    ${missing.map(
                        ([id, label]) =>
                            `<li>${esc(label)}</li>`
                    ).join('')}

                </ul>

                <p class="hint">
                    Đây là phản hồi dựa trên
                    các tiêu chí em tự lựa chọn,
                    không phải kết quả chấm điểm tự động.
                </p>
            `;

        } else {

            result.className = 'notice';

            result.innerHTML = `

                <h3>
                    ✓ Hoàn thành tự đánh giá phương án
                </h3>

                <p>
                    Em đã xem xét đầy đủ bốn tiêu chí:
                    giảm phát sinh, an toàn,
                    tính khả thi và khả năng đo lường.
                </p>

                <p>
                    Hãy trao đổi với giáo viên hoặc
                    các thành viên trong nhóm để
                    tiếp tục hoàn thiện giải pháp.
                </p>

                <p class="hint">
                    Kết quả tự đánh giá không thay thế
                    việc kiểm chứng giải pháp thực tế.
                </p>
            `;
        }
    }


    // =========================================================
    // HIEN THI THU THACH
    // =========================================================

    function renderDesignChallenge(resetForm = false) {

        if (challengeQueue.length === 0) {

            challengeQueue =
                shuffleChallenges();
        }

        currentChallenge =
            challengeQueue.shift();

        $('design-challenge-title').textContent =
            currentChallenge.title;

        $('design-challenge-text').textContent =
            currentChallenge.prompt;

        if (resetForm) {

            $('design-plan').value = '';

            $('design-test').value = '';

            designChecks.forEach(([id]) => {

                $(id).checked = false;
            });
        }

        $('design-result').className =
            'notice';

        $('design-result').textContent =
            'Hãy đề xuất phương án, xác định cách kiểm thử và tự đánh giá theo bốn tiêu chí.';
    }


    $('design-change').onclick = () => {

        const hasInput =
            $('design-plan').value.trim() ||
            $('design-test').value.trim();

        if (hasInput) {

            const agree = window.confirm(
                'Đổi thử thách sẽ xóa nội dung phương án hiện tại. Em có muốn tiếp tục không?'
            );

            if (!agree) return;
        }

        renderDesignChallenge(true);
    };


    // Tu dong phan hoi khi hoc sinh nhap noi dung

    E.on(
        [
            'design-plan',
            'design-test'
        ],
        'input',
        evaluateDesign
    );


    // Tu dong phan hoi khi danh dau tieu chi

    E.on(
        designChecks.map(([id]) => id),
        'change',
        evaluateDesign
    );


    // =========================================================
    // KHOI TAO
    // =========================================================

    renderDesignChallenge();

    compost();

    reset();

})();
