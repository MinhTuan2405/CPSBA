# Điểm nghẽn của mô hình As-Is và đề xuất giải pháp

Bản rút gọn để đưa vào báo cáo. Lập luận đầy đủ, căn cứ và cách kiểm chứng của từng điểm nằm ở thư mục [`bottle_neck/`](../bottle_neck/README.md).

## 1. Các vấn đề trong mô hình As-Is

Mô hình As-Is được dựng từ tài liệu công khai và chưa có số liệu khảo sát. Vì vậy các vấn đề dưới đây là điểm nghẽn tiềm ẩn, suy ra từ cấu trúc sơ đồ, và cần được đo, khảo sát trước khi kết luận. Điểm nghẽn được hiểu là chỗ yêu cầu hoặc thiết bị phải dừng lại chờ, dồn lại hoặc đi lại đường cũ, làm kéo dài thời gian từ lúc khách giao máy đến lúc khách nhận lại máy.

Trên đường đi của một thiết bị phải chuyển đi sửa, mô hình có mười hai chỗ thiết bị hoặc yêu cầu phải dừng lại chờ. Chỉ chỗ cuối cùng, là chờ khách đến nhận máy, có giới hạn thời gian: 60 ngày. Các vấn đề chính theo từng khâu như sau.

**Toàn quy trình**

- Với lỗi không xử lý nhanh được, cửa hàng chỉ nhận và trả máy. Thiết bị đổi tay bốn lần và có ba khoảng nằm chờ: chờ chuyển đi, chờ nơi xử lý nhận, chờ chuyển về.
- Máy gửi trung tâm bảo hành của hãng phải chờ mà không có giới hạn thời gian, không có bước hỏi lại hãng hay cập nhật cho khách.
- Chưa rõ ai cập nhật trạng thái của yêu cầu, nên khách có thể phải tự hỏi.
- Nhân viên cửa hàng đảm nhận hầu hết các bước. Việc không có khách đứng chờ, như giao nhận máy và báo khách, dễ bị dồn lại khi đông khách.

**Tiếp nhận tại quầy**

- Hướng xử lý được chọn theo phân loại sơ bộ, khi thiết bị chưa được kiểm tra kỹ thuật. Chọn chưa đúng thì các khâu sau phải làm lại: cửa hàng xử lý nhanh không thành, nơi xử lý không tiếp nhận, bảo hành chuyển thành sửa có phí.
- Bốn bước tiếp nhận, tra cứu, xác định quyền lợi và chọn hướng xử lý được làm lần lượt cho từng khách, nên dễ thành hàng chờ.
- Chưa có cách xử lý khi tra cứu không ra thông tin bảo hành, và chưa rõ ai kết luận lỗi của nhà sản xuất để xét đổi mới.

**Nhận thiết bị và lập phiếu tiếp nhận**

- Khách chỉ được hướng dẫn thoát tài khoản và sao lưu dữ liệu khi đã đứng ở quầy. Khách hoặc giữ quầy để làm, hoặc phải ra về và đến lần hai.
- Thông tin tiếp nhận ghi thiếu không gây chậm ngay, mà làm các khâu sau phải hỏi lại.

**Chuyển thiết bị đến nơi xử lý**

- Thiết bị nằm chờ ở cửa hàng trước khi được chuyển, trong khi khách nghĩ máy đang được xử lý.
- Chưa rõ mốc cửa hàng giao và mốc nơi xử lý nhận có được ghi nhận không, nên trong khoảng giữa có thể không bên nào đứng tên chịu trách nhiệm về thiết bị.
- Nơi xử lý có thể yêu cầu bổ sung thông tin hoặc không tiếp nhận sau khi thiết bị đã được chuyển đi, làm thiết bị phải chờ hoặc đi vòng.

**Kiểm tra kỹ thuật và sửa chữa**

- Việc sửa có phí phải chờ khách đồng ý phương án và chi phí, trong khi khách không có mặt, không có hạn phản hồi và không có bước nhắc.
- Việc xét linh kiện chỉ diễn ra sau khi khách đã đồng ý. Nếu phải chờ linh kiện thì hai khoảng chờ nối tiếp nhau.
- Máy chuyển từ cửa hàng phải chờ đến lượt chẩn đoán, và chưa rõ thứ tự ưu tiên so với máy của khách đến trực tiếp.
- Vòng sửa lại chưa rõ sau bao nhiêu lần thì dừng.
- Máy sửa xong nhưng khách chỉ được báo sau khi máy đã về đến cửa hàng.

**Trả thiết bị**

- Cửa hàng báo khách một lần rồi chờ: không kiểm tra tin đã đến khách chưa, không nhắc lại.
- Thiết bị có thể tồn ở cửa hàng đến 60 ngày rồi bị tháo gỡ linh kiện để tái chế, mà trước đó không có bước nhắc khách.
- Phiếu tiếp nhận là căn cứ duy nhất để lấy máy. Khách mất phiếu thì chưa có đường đi tiếp.
- Khách không nhận máy vì còn lỗi thì yêu cầu kết thúc ở trạng thái ngoại lệ, chưa có đường quay lại sửa.

## 2. Nguyên nhân và đề xuất giải pháp

Các vấn đề trên quy về bốn nguyên nhân chung. Giải quyết một nguyên nhân sẽ gỡ được nhiều vấn đề cùng lúc.

**Nguyên nhân 1: Quyết định ở quầy dựa trên thông tin sơ bộ.** Hướng xử lý, nơi xử lý và lời tư vấn đều được đưa ra trước khi thiết bị được kiểm tra kỹ thuật, nên sai lệch chỉ lộ ra ở các khâu sau. Đề xuất:

- Lập bảng quy tắc phân tuyến và danh mục lỗi cửa hàng được xử lý nhanh, để nhân viên tra bảng thay vì tự phán đoán.
- Kiểm tra ngoại quan và xác định nơi xử lý cụ thể ngay tại quầy, trước khi nhận máy.
- Nói trước với khách về khả năng phát sinh chi phí, và ghi vào phiếu mức chi phí khách đồng ý sửa mà không cần hỏi lại.
- Dùng mẫu tiếp nhận có các trường bắt buộc do cửa hàng và bộ phận sửa chữa cùng thống nhất.

**Nguyên nhân 2: Thiết bị đổi tay nhiều lần, nhưng mốc giao, mốc nhận và người chịu trách nhiệm chưa rõ.** Đề xuất:

- Giảm số lần đổi tay: mở rộng danh mục lỗi cửa hàng tự xử lý, và cho khách lựa chọn mang máy thẳng đến nơi sửa theo lịch cửa hàng đặt hộ.
- Chuyển máy theo lịch cố định có giờ chốt. Mỗi ca có một người phụ trách giao nhận máy và báo khách.
- Gửi hồ sơ đi trước, nơi xử lý xác nhận rồi mới chuyển thiết bị. Người giao và người nhận đều xác nhận bằng mã trên phiếu, có lưu thời điểm.
- Dùng một mã hồ sơ và một danh mục trạng thái chung cho cửa hàng và bộ phận sửa chữa. Khi sửa xong, báo kết quả cho cửa hàng và khách trước khi thiết bị về.
- Tại nơi sửa, tách hàng chờ lỗi đơn giản và lỗi phức tạp, và tính thứ tự từ lúc khách giao máy tại cửa hàng.
- Với máy gửi hãng, lưu mã tiếp nhận của hãng và giao một người rà soát theo kỳ, cập nhật cho khách.

**Nguyên nhân 3: Quy trình chờ khách ở bốn chỗ mà không có hạn và không có bước nhắc.** Bốn chỗ là quyết định tại quầy, chuẩn bị máy trước khi giao, đồng ý phương án và chi phí, và đến nhận máy. Đề xuất:

- Cho khách khai báo và đặt lịch trước. Báo khách thoát tài khoản và sao lưu từ trước khi đến, và hướng dẫn ngay khi tiếp nhận, song song với việc tra cứu bảo hành.
- Gửi báo giá qua kênh khách trả lời được ngay, có hạn phản hồi và có nhắc. Kiểm tra linh kiện ngay khi chẩn đoán và đưa thời gian chờ linh kiện vào báo giá.
- Báo khách ngay khi thiết bị sẵn sàng, có ghi nhận là đã báo thành công. Nhắc theo mốc, ghi rõ ngày hết hạn, và rà soát trước khi tháo gỡ linh kiện.

**Nguyên nhân 4: Các tình huống ngoài dự kiến chưa có đường đi tiếp.** Khi không có quy định sẵn, nhân viên phải dừng lại để hỏi và yêu cầu bị treo. Đề xuất:

- Quy định sẵn cách tra cứu thay thế, người kết luận khi xét đổi mới, và cách xử lý khi hãng từ chối bảo hành.
- Lưu hồ sơ khi khách chưa chuẩn bị xong máy, để lần sau không phải làm lại từ đầu.
- Gửi mã phiếu cho khách qua tin nhắn hoặc tài khoản. Khi khách mất phiếu, xác minh theo cách thay thế, có ghi nhận và có người duyệt.
- Cửa hàng thử lại lỗi ban đầu trước khi báo khách. Thiết bị còn lỗi được quay lại sửa theo đường ưu tiên, và số lần sửa lại có giới hạn.

Thứ tự thực hiện: trước hết đo các mốc thời gian và khảo sát để xác nhận điểm nghẽn nào là thật; sau đó làm các thay đổi chỉ cần quy định và phân công; rồi đến các thay đổi về thứ tự các bước; cuối cùng là các thay đổi cần công cụ. Một số đề xuất, như hạn phản hồi báo giá hay cách xác minh thay thế khi khách mất phiếu, thay đổi quy định đối với khách nên cần doanh nghiệp quyết định. Các đề xuất này là căn cứ để dựng mô hình To-Be.
