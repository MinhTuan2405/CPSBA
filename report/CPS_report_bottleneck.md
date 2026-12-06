# Vấn đề của mô hình As-Is, nguyên nhân và đề xuất giải pháp

## 1. Các vấn đề trong mô hình As-Is

Quy trình hiện tại có nhiều chỗ máy phải nằm chờ mà không ai sửa, hoặc việc đã làm phải làm lại. Khách vì thế phải chờ lâu hơn thời gian sửa thật sự. Từ lúc khách giao máy đến lúc nhận lại có mười hai chỗ phải chờ, và chỉ một chỗ có hạn: khách có 60 ngày để đến nhận máy. Ở các chỗ còn lại, chờ bao lâu cũng được và không ai phải làm gì khi chờ quá lâu.

**Nhìn cả quy trình**

- **Máy qua tay quá nhiều lần.** Trừ lỗi sửa nhanh được tại chỗ, cửa hàng không sửa mà chỉ nhận rồi gửi đi. Máy đi từ khách đến cửa hàng, sang nơi sửa, về lại cửa hàng rồi mới về tay khách. Mỗi lần chuyển là một lần máy nằm chờ.
- **Gửi máy lên hãng thì không biết bao giờ xong.** Cửa hàng gửi đi rồi chỉ chờ, không hỏi lại hãng, không báo gì cho khách. Ví dụ: khách gọi hỏi "máy tôi đến đâu rồi", nhân viên không có gì để trả lời.
- **Không ai được giao việc cập nhật tình trạng máy.** Khách không được báo, muốn biết thì phải tự tra cứu hoặc tự hỏi.
- **Nhân viên cửa hàng làm gần hết mọi việc.** Khi đông khách, họ lo cho người đang đứng trước mặt. Những việc không có khách đứng chờ, như gửi máy đi sửa hay gọi khách đến lấy máy, bị để lại sau.

**Tiếp nhận tại quầy**

- **Nhân viên phải đoán trước cách xử lý khi máy chưa được kiểm tra kỹ.** Đoán sai thì về sau phải làm lại. Ví dụ: khách được tư vấn là máy còn bảo hành, sửa miễn phí. Máy được gửi đi, kỹ thuật viên kiểm tra thì thấy lỗi không được bảo hành, phải sửa có phí. Khách bất ngờ, không đồng ý, và nhận lại máy chưa sửa sau khi đã chờ cả chặng gửi đi lẫn chặng gửi về.
- **Khách phải xếp hàng.** Khách nào cũng qua bốn bước: hỏi lỗi, tra bảo hành, xác định quyền lợi, chọn cách xử lý. Bốn bước làm lần lượt tại quầy, nên đông khách là thành hàng dài.
- **Gặp ca khó thì nhân viên không biết làm gì tiếp.** Ví dụ: tra số máy mà không ra thông tin bảo hành. Hoặc máy mua chưa đến 30 ngày bị lỗi, nhưng không rõ ai được quyền kết luận đó là lỗi của nhà sản xuất để đổi máy mới.

**Nhận máy và lập phiếu tiếp nhận**

- **Khách đến quầy rồi mới biết phải thoát tài khoản và sao lưu dữ liệu.** Việc này mất thời gian, cần có mạng và mật khẩu. Ví dụ: khách không nhớ mật khẩu tài khoản, đành mang máy về và hôm khác đến lại.
- **Ghi thiếu thông tin lúc nhận máy thì về sau phải hỏi lại.** Ví dụ: phiếu chỉ ghi "lỗi màn hình", kỹ thuật viên không biết lỗi xuất hiện khi nào nên phải gọi hỏi khách. Hoặc số điện thoại ghi sai, đến lúc cần thì không gọi được khách.

**Chuyển máy đến nơi sửa**

- **Máy nằm ở cửa hàng chờ được gửi đi.** Ví dụ: khách giao máy buổi chiều, chuyến gửi máy trong ngày đã đi, máy nằm lại đến hôm sau. Khách thì nghĩ máy đang được sửa.
- **Lúc máy đang trên đường thì không ai chịu trách nhiệm.** Bên giao và bên nhận không ký nhận với nhau. Máy đến trễ hay thất lạc cũng không ai biết, cho đến khi khách hỏi.
- **Máy đến nơi rồi mới bị trả về.** Nơi sửa thấy hồ sơ thiếu thông tin, hoặc không nhận sửa loại máy đó. Máy phải nằm chờ hoặc chuyển tiếp đi nơi khác.

**Kiểm tra kỹ thuật và sửa chữa**

- **Chờ khách đồng ý báo giá.** Khách không có mặt ở nơi sửa nên phải liên hệ từ xa. Không có hạn trả lời, không có bước nhắc. Ví dụ: gọi mà khách không nghe máy thì máy cứ nằm đó.
- **Khách đồng ý rồi mới xem có linh kiện không.** Nếu phải đợi linh kiện, khách chờ thêm một đợt nữa mà lúc đồng ý không hề biết.
- **Máy gửi từ cửa hàng dễ bị xếp sau.** Nơi sửa còn phục vụ khách mang máy đến trực tiếp, và không có quy tắc máy nào được làm trước.
- **Sửa chưa được thì sửa lại, không giới hạn số lần.**
- **Sửa xong nhưng khách chưa biết.** Phải đợi máy về đến cửa hàng, cửa hàng mới báo khách.

**Trả máy**

- **Cửa hàng chỉ báo khách một lần.** Không kiểm tra khách đã nhận được tin chưa, không nhắc lại. Ví dụ: tin báo gửi vào số điện thoại ghi sai, khách không biết máy đã xong.
- **Quá 60 ngày khách không đến thì máy bị tháo linh kiện để tái chế**, mà trước đó không có lần nhắc nào.
- **Mất phiếu tiếp nhận là không lấy được máy.** Phiếu là căn cứ duy nhất để nhận máy, và quy trình không nói phải làm gì khi khách làm mất.
- **Khách thấy máy vẫn còn lỗi thì quy trình dừng ở đó.** Không có bước đưa máy quay lại sửa.

## 2. Nguyên nhân và đề xuất giải pháp

Sơ đồ nhân quả dưới đây xếp các nguyên nhân làm thời gian bảo hành, sửa chữa bị kéo dài theo sáu nhóm của mô hình 6M. Nhóm Machine (công cụ) để trống vì không ghi nhận nguyên nhân nào thuộc nhóm này.

![Sơ đồ nhân quả dựa trên mô hình 6M](CPS_report_fishbone.png)

*Hình: Sơ đồ nhân – quả dựa trên mô hình 6M*

Dưới đây là nguyên nhân và giải pháp của năm nhóm còn lại.

**Con người (Man).** Nhân viên cửa hàng làm gần hết mọi việc, phải tự đoán cách xử lý tại quầy, và không ai được giao hẳn việc giao nhận máy hay báo khách. Giải pháp:

- Làm sẵn một bảng tra: loại máy nào, còn bảo hành hay không, lỗi gì thì xử lý ở đâu. Nhân viên tra bảng thay vì tự đoán. Kèm theo là danh sách các lỗi cửa hàng được sửa nhanh tại chỗ.
- Mỗi ca giao hẳn cho một người lo việc giao nhận máy và báo khách.
- Chỉ định rõ ai ở cửa hàng được kết luận lỗi của nhà sản xuất để đổi máy mới.
- Cho khách khai lỗi và đặt lịch trước khi đến, để bớt việc dồn tại quầy.

**Cách làm (Method).** Máy qua tay nhiều lần, việc hướng dẫn sao lưu và việc xem linh kiện đều làm quá muộn, khách không được báo theo từng mốc nên phải tự tra cứu, và gặp tình huống bất thường thì quy trình không nói phải làm gì. Giải pháp:

- Bớt số lần chuyển máy: cho cửa hàng tự sửa thêm một số lỗi hay gặp. Với lỗi phải gửi đi, cho khách chọn mang máy thẳng đến nơi sửa, cửa hàng đặt lịch giúp.
- Gửi máy theo giờ cố định trong ngày. Ví dụ: máy nhận trước giờ chốt thì đi ngay chuyến đó, nên nhân viên nói được cho khách biết máy sẽ rời cửa hàng lúc nào.
- Làm sớm những việc đang làm muộn. Nhắc khách sao lưu và thoát tài khoản từ ở nhà; nếu khách chưa làm thì hướng dẫn ngay lúc tiếp nhận, để khách làm trong khi nhân viên tra bảo hành. Xem có linh kiện không ngay khi kiểm tra máy, và ghi thời gian chờ linh kiện vào báo giá. Chốt nơi sửa ngay tại quầy và gửi thông tin máy đi trước, nơi sửa đồng ý nhận thì mới chuyển máy.
- Báo cho khách ở các mốc chính: nơi sửa đã nhận máy, đã có báo giá, đã sửa xong, máy sẵn sàng để nhận. Sửa xong thì báo ngay cho cửa hàng và khách, không đợi máy về.
- Quy định sẵn cách xử lý tình huống bất thường. Khách chưa kịp sao lưu phải ra về thì lưu lại hồ sơ, lần sau đến chỉ việc giao máy. Máy về đến cửa hàng thì nhân viên bật lên thử đúng lỗi ban đầu trước khi gọi khách; còn lỗi thì gửi sửa lại ngay và được ưu tiên.

**Hồ sơ, giấy tờ (Material).** Thông tin trên phiếu ghi thiếu hoặc sai, phiếu tiếp nhận là căn cứ duy nhất để nhận máy, và có máy tra không ra thông tin bảo hành. Giải pháp:

- Dùng mẫu phiếu có các mục bắt buộc phải điền, do cửa hàng và nơi sửa cùng thống nhất, để kỹ thuật viên nhận máy là làm được ngay. Xem kỹ bên ngoài máy ngay tại quầy, ví dụ vết nứt, móp hay dấu hiệu vào nước, và lưu lại cùng hồ sơ.
- Gửi mã phiếu vào tin nhắn hoặc tài khoản của khách. Ví dụ: khách làm mất phiếu vẫn nhận được máy, sau khi xác minh bằng mã gửi về số điện thoại và giấy tờ tùy thân, có người quản lý duyệt.
- Quy định sẵn khi tra không ra bảo hành thì tra bằng cách nào khác, ví dụ theo số điện thoại mua hàng hoặc hóa đơn, và ai là người quyết định.

**Theo dõi, đo lường (Measurement).** Chỉ một trong mười hai chỗ chờ có hạn thời gian, không ai ghi lại lúc giao và lúc nhận máy, cửa hàng báo khách một lần mà không kiểm tra tin đã đến chưa, và chờ quá lâu cũng không ai nhắc. Giải pháp:

- Đặt hạn và nhắc cho các chỗ chờ. Báo giá có hạn trả lời và có nhắc. Máy chờ khách đến nhận thì nhắc theo từng đợt, ghi rõ ngày hết hạn, và phải rà lại trước khi tháo linh kiện. Số lần sửa lại cũng có giới hạn.
- Khi giao và khi nhận máy, hai bên đều quét mã trên phiếu để ghi lại thời điểm.
- Ghi lại tin báo đã đến khách chưa. Chưa đến thì gọi điện hoặc thử kênh khác.
- Cửa hàng và nơi sửa dùng chung một mã hồ sơ và một cách gọi tình trạng máy, để biết máy đang ở đâu và đã chờ bao lâu.

**Môi trường bên ngoài (Milieu).** Máy gửi hãng thì phụ thuộc hãng, khách chậm trả lời báo giá hoặc chậm đến nhận máy, và nơi sửa còn phải phục vụ khách đến trực tiếp. Giải pháp:

- Với máy gửi hãng, giữ lại mã tiếp nhận của hãng và giao một người định kỳ hỏi hãng rồi báo lại cho khách. Quy định sẵn hãng từ chối bảo hành thì báo khách thế nào.
- Nói trước với khách là có thể phải trả tiền, và hỏi luôn mức khách chấp nhận. Ví dụ: khách ghi trên phiếu "dưới 500 nghìn thì cứ sửa". Chi phí thực tế là 400 nghìn thì nơi sửa làm luôn, không phải gọi hỏi lại.
- Gửi báo giá qua tin nhắn để khách bấm đồng ý hoặc từ chối ngay.
- Ở nơi sửa, lỗi đơn giản và lỗi khó xếp hai hàng riêng. Thứ tự tính từ lúc khách giao máy ở cửa hàng.

Nên làm theo thứ tự từ dễ đến khó: trước là những việc chỉ cần đặt quy định và phân công người, sau đó là những việc phải đổi thứ tự các bước, cuối cùng là những việc cần phần mềm hoặc công cụ mới. Các giải pháp này là cơ sở để dựng mô hình To-Be.
