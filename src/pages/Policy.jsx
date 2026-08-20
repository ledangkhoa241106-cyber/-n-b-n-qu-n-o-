import { useParams } from 'react-router-dom';

const policiesData = {

  delivery: {
    title: 'Chính sách Giao hàng Siêu Tốc',
    content: (
      <>
        <p className="mb-4">FashionStore cam kết mang đến trải nghiệm nhận hàng nhanh chóng và tiện lợi nhất cho khách hàng thông qua dịch vụ <strong>Giao Hàng Siêu Tốc</strong>.</p>
        <h4 className="font-bold mb-2">1. Thời gian giao hàng:</h4>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Nội thành TP.HCM và Hà Nội:</strong> Nhận hàng chỉ trong <strong>2 tiếng</strong> kể từ lúc chốt đơn thành công.</li>
          <li><strong>Các tỉnh thành khác:</strong> Giao hàng tiêu chuẩn từ 2 - 3 ngày làm việc.</li>
        </ul>
        <h4 className="font-bold mb-2">2. Chi phí vận chuyển:</h4>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Miễn phí vận chuyển:</strong> Áp dụng cho mọi đơn hàng có giá trị từ 500,000đ trở lên.</li>
          <li>Đơn hàng dưới 500,000đ: Phí vận chuyển đồng giá 30,000đ cho mọi khu vực.</li>
        </ul>
        <h4 className="font-bold mb-2">3. Quy trình theo dõi đơn hàng:</h4>
        <p className="mb-4">Ngay sau khi đơn hàng được đặt thành công, khách hàng có thể theo dõi trực tiếp lộ trình của shipper thông qua hệ thống định vị thời gian thực tại phần <strong>Chi tiết đơn hàng</strong>.</p>
      </>
    )
  },
  payment: {
    title: 'Chính sách thanh toán',
    content: (
      <>
        <p className="mb-4">Chúng tôi cung cấp nhiều phương thức thanh toán linh hoạt và an toàn cho khách hàng, bao gồm:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Thanh toán khi nhận hàng (COD):</strong> Khách hàng thanh toán bằng tiền mặt cho nhân viên giao hàng khi nhận được sản phẩm.</li>
          <li><strong>Thanh toán qua thẻ tín dụng/ghi nợ:</strong> Hỗ trợ thẻ Visa, MasterCard, JCB. Giao dịch được bảo mật tuyệt đối.</li>
          <li><strong>Thanh toán qua ví điện tử:</strong> Hỗ trợ thanh toán qua MoMo, ZaloPay, VNPay.</li>
          <li><strong>Chuyển khoản ngân hàng:</strong> Khách hàng có thể chuyển khoản trực tiếp vào tài khoản của FashionStore. Thông tin tài khoản sẽ được cung cấp trong quá trình thanh toán.</li>
        </ul>
        <p>Lưu ý: Mọi giao dịch trực tuyến đều được mã hóa và bảo vệ theo tiêu chuẩn an ninh mạng mới nhất.</p>
      </>
    )
  },
  return: {
    title: 'Chính sách đổi trả',
    content: (
      <>
        <p className="mb-4">FashionStore cam kết mang lại sự hài lòng tối đa cho khách hàng. Nếu bạn không hài lòng với sản phẩm, bạn có thể yêu cầu đổi trả theo các điều kiện sau:</p>
        <h4 className="font-bold mb-2">1. Điều kiện đổi trả:</h4>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Sản phẩm còn nguyên tem, mác, chưa qua sử dụng, giặt ủi hay chỉnh sửa.</li>
          <li>Thời gian yêu cầu đổi trả trong vòng <strong>7 ngày</strong> kể từ ngày nhận hàng.</li>
          <li>Cần có hóa đơn mua hàng hoặc thông tin xác nhận đơn hàng.</li>
          <li>Không áp dụng cho các sản phẩm đồ lót, đồ bơi, phụ kiện hoặc sản phẩm trong chương trình khuyến mãi đặc biệt (trừ lỗi từ nhà sản xuất).</li>
        </ul>
        <h4 className="font-bold mb-2">2. Quy trình đổi trả:</h4>
        <p className="mb-4">Vui lòng liên hệ với bộ phận chăm sóc khách hàng qua Hotline hoặc Email để được hướng dẫn chi tiết. Sau khi nhận được sản phẩm hoàn trả và kiểm tra đạt yêu cầu, chúng tôi sẽ tiến hành đổi sản phẩm mới hoặc hoàn tiền cho bạn trong vòng 3-5 ngày làm việc.</p>
      </>
    )
  },
  warranty: {
    title: 'Chính sách bảo hành',
    content: (
      <>
        <p className="mb-4">Để đảm bảo quyền lợi của khách hàng, FashionStore áp dụng chính sách bảo hành cho các lỗi phát sinh từ nhà sản xuất:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Thời hạn bảo hành:</strong> 30 ngày kể từ ngày mua hàng đối với các sản phẩm quần áo, và 90 ngày đối với các sản phẩm giày dép, túi xách cao cấp.</li>
          <li><strong>Phạm vi bảo hành:</strong> Bao gồm các lỗi về đường may, nút đính, khóa kéo, lỗi in ấn/thêu, hoặc chất liệu bị lỗi (phai màu nhanh không do cách giặt, bong tróc).</li>
          <li><strong>Trường hợp từ chối bảo hành:</strong> Sản phẩm hư hỏng do lỗi người sử dụng (rách, xước, dính hóa chất, giặt ủi sai cách) hoặc hao mòn tự nhiên trong quá trình sử dụng.</li>
        </ul>
        <p>Chúng tôi sẽ sửa chữa miễn phí hoặc đổi sản phẩm mới tương đương nếu sản phẩm không thể khắc phục được lỗi.</p>
      </>
    )
  },
  privacy: {
    title: 'Bảo mật thông tin',
    content: (
      <>
        <p className="mb-4">Bảo vệ dữ liệu cá nhân của khách hàng là ưu tiên hàng đầu của chúng tôi. Chính sách bảo mật này giải thích cách chúng tôi thu thập và sử dụng thông tin của bạn.</p>
        <h4 className="font-bold mb-2">1. Thu thập thông tin:</h4>
        <p className="mb-4">Chúng tôi thu thập thông tin khi bạn đăng ký tài khoản, đặt hàng, đăng ký nhận bản tin, bao gồm: Họ tên, email, số điện thoại, địa chỉ giao hàng.</p>
        <h4 className="font-bold mb-2">2. Sử dụng thông tin:</h4>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Xử lý đơn hàng và giao hàng.</li>
          <li>Cung cấp thông tin hỗ trợ và chăm sóc khách hàng.</li>
          <li>Gửi thông báo về các chương trình khuyến mãi, sản phẩm mới (nếu bạn đồng ý nhận).</li>
        </ul>
        <h4 className="font-bold mb-2">3. Cam kết bảo mật:</h4>
        <p className="mb-4">FashionStore cam kết tuyệt đối không bán, chia sẻ hay trao đổi thông tin cá nhân của khách hàng cho bất kỳ bên thứ ba nào khác, ngoại trừ các đơn vị vận chuyển để phục vụ cho việc giao hàng. Dữ liệu của bạn được lưu trữ an toàn và bảo vệ bằng các biện pháp kỹ thuật tiên tiến.</p>
      </>
    )
  }
};

export default function Policy() {
  const { type } = useParams();
  const policy = policiesData[type];

  if (!policy) {
    return (
      <div className="container py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Không tìm thấy chính sách</h1>
        <p className="text-muted">Chính sách bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ bỏ.</p>
      </div>
    );
  }

  return (
    <div className="container max-w-4xl py-12">
      <div className="bg-card rounded-lg p-8 shadow-sm" style={{ backgroundColor: 'var(--card)' }}>
        <h1 className="text-3xl font-bold mb-6 text-primary border-b pb-4" style={{ borderColor: 'var(--border)' }}>
          {policy.title}
        </h1>
        <div className="prose max-w-none text-card-foreground" style={{ lineHeight: '1.8' }}>
          {policy.content}
        </div>
      </div>
    </div>
  );
}
