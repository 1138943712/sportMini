declare namespace User {
  interface RegisterParams {
    phone: string;
    code: string;
    openId: string;
    nickname?: string;
    avatarUrl?: string;
    deptId: number;
    username?: string;
    userType: number; // 0-系统用户，1-会员，2-家长，3-团体，4-教练，5-员工，6-子女
  }
  interface LoginParams {
    phone: string;
    code: string;
    openId: string;
    deptId: number;
    username?: string;
    password?: string;
    userType: number; // 0-系统用户，1-会员，2-家长，3-团体，4-教练，5-员工，6-子女
  }
  // 账号密码登录
  interface LoginParamsPassword {

    username: string;
    password: string;
  }

  interface LoginWxParams {
   code: string,
   userType: number; // 0-系统用户，1-会员，2-家长，3-团体，4-教练，5-员工，6-子女
  }
  interface UpdateUserInfo {
    id: number;
    username?: string;
    password?: string;
    nickname?: string;
    realName?: string;
    idCard?: string;
    userType?: number;
    phone?: string;
    email?: string;
    avatar?: string;
    deptId?: number;
    isAdmin?: number;
    status?: number;
    deleted?: number;
    lastLoginTime?: string;
    roleIds?: number[];
    createBy?: string;
    updateBy?: string;
    birthday?: string;
    address?: string;
    profession?: string;
    remark?: string;
  }

}
