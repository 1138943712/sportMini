export default defineAppConfig({
  pages: [
  "pages/gym-selection/index",
  "pages/entrance/entrance",
  "pages/login/login",
  'pages/index/index', 
  "pages/my/my", 
  "pages/member/member", 
  "pages/parent/parent", 
  "pages/group/group", 
  "pages/staff/staff", 
  "pages/coach/coach", 
  "pages/notice/notice", 
  "pages/notice/noticeDetail/noticeDetail", 
  "pages/consumption/consumption",
  "pages/coach-detail/coach-detail",
  "pages/venue-detail/venue-detail",
  "pages/venue-comments-list/venue-comments-list",
  "pages/venue-book/venue-book",
  "pages/venue-list/index",
  "pages/coach-team/coach-team",
  "pages/course-detail/course-detail",
  "pages/points-detail/points-detail",
  "pages/points-mall/points-mall",
  "pages/pay/pay",
],

  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#666',
    selectedColor: '#333',
    backgroundColor: '#fff',
    borderStyle: 'black',
    list: [
    {
      pagePath: 'pages/gym-selection/index',
      text: '体育馆',
      iconPath: 'assets/tabber/home.png',
      selectedIconPath: 'assets/tabber/home_active.png'
    },
    {
      pagePath: 'pages/my/my',
      text: '我的',
      iconPath: 'assets/tabber/user.png',
      selectedIconPath: 'assets/tabber/user_active.png'
    }]

  }
});