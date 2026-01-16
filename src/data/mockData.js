// Dữ liệu artist duy nhất
// Trong file mockData.js
export const artists = [
  {
    id: 1,
    name: 'Trần Tấn Thành',
    specialty: ['Traditional', 'Japanese', 'Realism', 'Minimalist'],
    experience: '5 năm',
    avatar: 'https://i.ibb.co/twr66GZJ/616234007-893516323183229-2929530653027509964-n.jpg?w=300&h=300&fit=crop',
    rating: 4.8,
    completedWorks: 340,
    phone: '0983 832 373', // THÊM SỐ RIÊNG
    zalo: '0983832373', // THÊM ZALO
    description: 'Chuyên về các phong cách tattoo truyền thống và hiện đại. Với 5 năm kinh nghiệm tại studio 1973 Ink Tây Ninh, đã thực hiện hơn 320 tác phẩm cho khách hàng.',
    stats: [
      { label: 'Tác phẩm đã thực hiện', value: '317+' },
      { label: 'Khách hàng hài lòng', value: '95%' },
      { label: 'Năm kinh nghiệm', value: '5' },
      { label: 'Phong cách thành thạo', value: '4' }
    ]
  },
  {
    id: 2,
    name: 'Thạch Dết',
    specialty: ['Khmer Traditional', 'Khmer Sacred Geometry', 'Realism', 'Japanese', 'Minimalist'],
    experience: '6 năm',
    avatar: 'https://i.ibb.co/7xxmHZ5L/297868487-592711148985478-4992535061343041711-n.jpg?w=300&h=300&fit=crop',
    rating: 4.7,
    completedWorks: 316,
    phone: '0325 919 391', // SỐ RIÊNG CHO ARTIST 2
    zalo: '0325919391', // ZALO RIÊNG
    description: 'Nghệ nhân xăm chuyên sâu về nghệ thuật xăm truyền thống Khmer. Với 6 năm kinh nghiệm tại studio 1973 Ink Tây Ninh, tôi đã thực hiện hơn 120 tác phẩm, trong đó phần lớn là các họa tiết, hoa văn và biểu tượng linh thiêng của văn hóa Khmer, mang đậm tinh thần tâm linh và tính thẩm mỹ độc đáo.',
    stats: [
      { label: 'Tác phẩm Khmer đã thực hiện', value: '280+' },
      { label: 'Khách hàng hài lòng', value: '95%' },
      { label: 'Năm kinh nghiệm', value: '6' },
      { label: 'Dòng hình xăm thành thạo', value: '5' }
    ]
  }
];

export const tattooStyles = [
  { 
    id: 1, 
    name: 'Traditional', 
    icon: 'anchor', // Có sẵn: FaAnchor
    description: 'Phong cách cổ điển với đường viền đậm' 
  },
  { 
    id: 2, 
    name: 'Japanese', 
    icon: 'dragon', // Có sẵn: FaDragon
    description: 'Nghệ thuật xăm hình Nhật Bản truyền thống' 
  },
  { 
    id: 3, 
    name: 'Realism', 
    icon: 'portrait', // Có sẵn: FaPortrait
    description: 'Tái tạo hình ảnh chân thực như ảnh chụp' 
  },
  { 
    id: 4, 
    name: 'Geometric', 
    icon: 'shapes', // Có sẵn: FaShapes
    description: 'Sử dụng hình dạng hình học và patterns' 
  },
  { 
    id: 5, 
    name: 'Watercolor', 
    icon: 'paintBrush', // Có sẵn: FaPaintBrush
    description: 'Hiệu ứng màu nước với các vệt màu loang' 
  },
  { 
    id: 6, 
    name: 'Minimalist', 
    icon: 'minus', // Có sẵn: FaMinus
    description: 'Thiết kế nhỏ, đơn giản nhưng ý nghĩa' 
  },
  { 
    id: 7, 
    name: 'Khmer Traditional', 
    icon: 'sword', // Có sẵn: FaFistRaised (đặt tên là sword)
    description: 'Nghệ thuật xăm truyền thống Khmer cổ' 
  },
  { 
    id: 8, 
    name: 'Khmer Sacred Geometry', 
    icon: 'mandala', // Có sẵn: FaSwatchbook (đặt tên là mandala)
    description: 'Hình học thiêng liêng theo văn hóa Khmer' 
  }
];

export const galleryItems = [
  {
    id: 1,
    title: 'Rồng Traditional',
    style: 'traditional',
    image: 'https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=400&h=500&fit=crop',
    likes: 42,
    placement: 'Cánh tay',
    hours: 5
  },
  {
    id: 2,
    title: 'Cá chép Nhật',
    style: 'japanese',
    image: 'https://images.unsplash.com/photo-1605647533135-51b5906087d0?w=400&h=500&fit=crop',
    likes: 38,
    placement: 'Lưng',
    hours: 8
  },
  {
    id: 3,
    title: 'Chân dung Realism',
    style: 'realism',
    image: 'https://images.unsplash.com/photo-1579546929662-711aa81148cf?w=400&h=500&fit=crop',
    likes: 56,
    placement: 'Ngực',
    hours: 12
  },
  {
    id: 4,
    title: 'Mandala Geometric',
    style: 'geometric',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=500&fit=crop',
    likes: 29,
    placement: 'Cổ tay',
    hours: 3
  },
  {
    id: 5,
    title: 'Hoa màu nước',
    style: 'watercolor',
    image: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=400&h=500&fit=crop',
    likes: 47,
    placement: 'Cẳng chân',
    hours: 4
  },
  {
    id: 6,
    title: 'Hình tối giản',
    style: 'minimalist',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop',
    likes: 61,
    placement: 'Cổ tay',
    hours: 1
  }
];

export const pricingData = [
  {
    size: 'Nhỏ (5-10cm)',
    price: '500.000 - 1.500.000 VNĐ',
    time: '1-2 giờ',
    description: 'Hình nhỏ, đơn giản như chữ, ký hiệu nhỏ'
  },
  {
    size: 'Trung (10-20cm)',
    price: '1.500.000 - 3.000.000 VNĐ',
    time: '2-4 giờ',
    description: 'Hình chi tiết vừa, hoa văn phức tạp'
  },
  {
    size: 'Lớn (20-30cm)',
    price: '3.000.000 - 6.000.000 VNĐ',
    time: '4-8 giờ',
    description: 'Hình lớn, nhiều chi tiết, tả thực'
  },
  {
    size: 'Full sleeve',
    price: '8.000.000 - 15.000.000 VNĐ',
    time: '15-25 giờ',
    description: 'Xăm kín tay, thường chia làm nhiều buổi'
  }
];

export const faqData = [
  {
    question: 'Quy trình xăm hình như thế nào?',
    answer: '1. Tư vấn ý tưởng → 2. Thiết kế mẫu → 3. Vẽ phác thảo lên da → 4. Thực hiện xăm → 5. Hướng dẫn chăm sóc. Toàn bộ quá trình đảm bảo vô trùng và an toàn.'
  },
  {
    question: 'Xăm hình có đau không?',
    answer: 'Cảm giác đau tùy thuộc vào vị trí xăm và ngưỡng chịu đau của mỗi người. Vị trí ít đau: cánh tay, đùi, bắp chân. Vị trí nhiều đau: xương sườn, bàn tay, mắt cá.'
  },
  {
    question: 'Thời gian lành vết xăm?',
    answer: 'Vết xăm bề ngoài lành sau 2-3 tuần, da hoàn toàn ổn định sau 4-6 tuần. Trong thời gian này cần tuân thủ hướng dẫn chăm sóc: không ngâm nước, thoa kem dưỡng, tránh nắng.'
  },
  {
    question: 'Có bảo hành hình xăm không?',
    answer: 'Bảo hành chỉnh sửa miễn phí trong vòng 1 tháng nếu có lỗi kỹ thuật từ phía artist. Đối với hình xăm cũ, chúng tôi có dịch vụ cover-up và chỉnh sửa với chi phí riêng.'
  },
  {
    question: 'Có cần đặt cọc không?',
    answer: 'Cần đặt cọc 30% giá trị đơn hàng để giữ chỗ. Tiền cọc sẽ được trừ vào tổng chi phí. Hủy lịch trước 48h được hoàn lại cọc, hủy trong vòng 24h mất cọc.'
  }
];

export const aftercareSteps = [
  {
    step: '1',
    title: 'Giữ băng gạc',
    description: 'Giữ băng gạc trong 2-3 giờ đầu. Tháo băng nhẹ nhàng dưới vòi nước ấm.',
    icon: 'shield'
  },
  {
    step: '2',
    title: 'Làm sạch',
    description: 'Rửa nhẹ nhàng bằng nước ấm và xà phòng dịu nhẹ. Vỗ khô bằng khăn sạch.',
    icon: 'check'
  },
  {
    step: '3',
    title: 'Thoa kem dưỡng',
    description: 'Thoa một lớp mỏng kem dưỡng chuyên dụng 2-3 lần/ngày trong 2 tuần.',
    icon: 'palette'
  },
  {
    step: '4',
    title: 'Tránh tiếp xúc',
    description: 'Tránh ánh nắng trực tiếp, bể bơi, bồn tắm nước nóng trong 2 tuần.',
    icon: 'warning'
  },
  {
    step: '5',
    title: 'Không gãi',
    description: 'Không gãi, cậy vảy. Để vảy tự bong tróc. Nếu ngứa, vỗ nhẹ thay vì gãi.',
    icon: 'times'
  },
  {
    step: '6',
    title: 'Theo dõi',
    description: 'Theo dõi dấu hiệu nhiễm trùng: sưng đỏ kéo dài, mủ, sốt. Liên hệ ngay nếu có.',
    icon: 'bell'
  }
];