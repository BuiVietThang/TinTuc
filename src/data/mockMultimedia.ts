/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  publishedAt: string;
}

export interface PodcastItem {
  id: string;
  title: string;
  host: string;
  duration: string;
  thumbnail: string;
  publishedAt: string;
}

export const mockVideos: VideoItem[] = [
  {
    id: 'v1',
    title: 'Đánh giá chi tiết iPhone 15 Pro sau 6 tháng sử dụng',
    thumbnail: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
    duration: '12:45',
    views: '1.2M',
    publishedAt: '2 giờ trước'
  },
  {
    id: 'v2',
    title: 'Hành trình chinh phục đỉnh Fansipan của nhóm bạn trẻ',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
    duration: '18:20',
    views: '450K',
    publishedAt: '5 giờ trước'
  },
  {
    id: 'v4',
    title: 'Phát trực tiếp: Tên lửa của SpaceX rời bệ phóng',
    thumbnail: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=800',
    duration: ' LIVE',
    views: '2.5M',
    publishedAt: 'Đang diễn ra'
  },
  {
    id: 'v3',
    title: 'Top 5 món ăn đường phố không thể bỏ qua tại Hà Nội',
    thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
    duration: '08:15',
    views: '890K',
    publishedAt: '1 ngày trước'
  },
  {
    id: 'v5',
    title: 'Khám phá thế giới dưới lòng đại dương',
    thumbnail: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
    duration: '25:10',
    views: '670K',
    publishedAt: '2 ngày trước'
  },
  {
    id: 'v6',
    title: 'Làm chủ kỹ năng giao tiếp trong công việc',
    thumbnail: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800',
    duration: '15:30',
    views: '320K',
    publishedAt: '3 ngày trước'
  }
];

export const mockPodcasts: PodcastItem[] = [
  {
    id: 'p1',
    title: 'Tập 45: Tương lai của kinh tế số tại Việt Nam',
    host: 'Nguyễn Văn A',
    duration: '45:00',
    thumbnail: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800',
    publishedAt: 'Hôm nay'
  },
  {
    id: 'p2',
    title: 'Chuyện nghề: Làm sao để cân bằng cuộc sống',
    host: 'Trần Thị B',
    duration: '32:15',
    thumbnail: 'https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&q=80&w=800',
    publishedAt: 'Hôm qua'
  },
  {
    id: 'p4',
    title: 'AI và đời sống: Chúng ta đang ở đâu?',
    host: 'Dr. Lê Minh',
    duration: '50:20',
    thumbnail: 'https://images.unsplash.com/photo-1593697972672-93e23fd81bd8?auto=format&fit=crop&q=80&w=800',
    publishedAt: '2 ngày trước'
  },
  {
    id: 'p3',
    title: 'Sách hay mỗi ngày: Review "Atomic Habits"',
    host: 'Lê Văn C',
    duration: '15:40',
    thumbnail: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=800',
    publishedAt: '3 ngày trước'
  },
  {
    id: 'p5',
    title: 'Tâm lý học hành vi trong đầu tư',
    host: 'Hồ Hoàng',
    duration: '40:10',
    thumbnail: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=800',
    publishedAt: '5 ngày trước'
  }
];
