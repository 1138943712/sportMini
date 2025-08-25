export default defineAppConfig({
  pages: [
    "pages/gym-selection/index",
    "pages/entrance/entrance",
    "pages/gym-list/index",
  ],

  subPackages: [
    {
      root: "packageVenue",
      pages: [
        "venue-detail/venue-detail",
        "venue-comments-list/venue-comments-list",
        "venue-book/venue-book",
        "venue-list/index"
      ]
    },
    {
      root: "packageCourse",
      pages: [
        "course-detail/course-detail",
        "course-list/course-list"
      ]
    },
    {
      root: "packageCoach",
      pages: [
        "coach/coach",
        "coach-detail/coach-detail",
        "coach-team/coach-team"
      ]
    },
    {
      root: "packageMember",
      pages: [
        "member/member",
        "parent/parent",
        "group/group",
        "staff/staff",
        "member-recharge/member-recharge"
      ]
    },
    {
      root: "packageBusiness",
      pages: [
        "consumption/consumption",
        "consumption-detail/consumption-detail",
        "consumption-records/consumption-records",
        "pay/pay",
        "order-list/order-list"
      ]
    },
    {
      root: "packagePoints",
      pages: [
        "points-detail/points-detail",
        "points-mall/points-mall"
      ]
    },
    {
      root: "packageOther",
      pages: [
        "notice/notice",
        "notice/noticeDetail/noticeDetail",
        "sports-rules/sports-rules"
      ]
    },
    {
      root: "packageUser",
      pages: [
        "login/login",
        "user-profile/user-profile"
      ]
    },
    {
      root: "packageParent",
      pages: [
        "home/index",
        "course-management/index",
        "profile/index",
        "announcement-detail/index",
        "child-course-calendar/index",
        "teaching-dynamics/index",
        "child-selection/index",
        "course-category/index",
        "course-detail/index",
        "course-registration/index",
        "child-schedule/index",
        "child-management/index",
        "account-management/index",
        "my-orders/index"
      ]
    }
  ],



  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black'
  },

});
