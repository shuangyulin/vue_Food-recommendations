import VueRouter from 'vue-router'
//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Messages from '../pages/messages/list'
import Forum from '../pages/forum/list'
import ForumAdd from '../pages/forum/add'
import ForumDetail from '../pages/forum/detail'
import MyForumList from '../pages/forum/myForumList'
import Storeup from '../pages/storeup/list'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import payList from '../pages/pay'

import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import shiwufenleiList from '../pages/shiwufenlei/list'
import shiwufenleiDetail from '../pages/shiwufenlei/detail'
import shiwufenleiAdd from '../pages/shiwufenlei/add'
import shiwuxinxiList from '../pages/shiwuxinxi/list'
import shiwuxinxiDetail from '../pages/shiwuxinxi/detail'
import shiwuxinxiAdd from '../pages/shiwuxinxi/add'
import xindefenxiangList from '../pages/xindefenxiang/list'
import xindefenxiangDetail from '../pages/xindefenxiang/detail'
import xindefenxiangAdd from '../pages/xindefenxiang/add'
import yinshijiluList from '../pages/yinshijilu/list'
import yinshijiluDetail from '../pages/yinshijilu/detail'
import yinshijiluAdd from '../pages/yinshijilu/add'
import jiankangfenxiList from '../pages/jiankangfenxi/list'
import jiankangfenxiDetail from '../pages/jiankangfenxi/detail'
import jiankangfenxiAdd from '../pages/jiankangfenxi/add'
import jiankangzhidaoList from '../pages/jiankangzhidao/list'
import jiankangzhidaoDetail from '../pages/jiankangzhidao/detail'
import jiankangzhidaoAdd from '../pages/jiankangzhidao/add'
import forumtypeList from '../pages/forumtype/list'
import forumtypeDetail from '../pages/forumtype/detail'
import forumtypeAdd from '../pages/forumtype/add'
import forumreportList from '../pages/forumreport/list'
import forumreportDetail from '../pages/forumreport/detail'
import forumreportAdd from '../pages/forumreport/add'
import newstypeList from '../pages/newstype/list'
import newstypeDetail from '../pages/newstype/detail'
import newstypeAdd from '../pages/newstype/add'
import aboutusList from '../pages/aboutus/list'
import aboutusDetail from '../pages/aboutus/detail'
import aboutusAdd from '../pages/aboutus/add'
import systemintroList from '../pages/systemintro/list'
import systemintroDetail from '../pages/systemintro/detail'
import systemintroAdd from '../pages/systemintro/add'
import discussshiwuxinxiList from '../pages/discussshiwuxinxi/list'
import discussshiwuxinxiDetail from '../pages/discussshiwuxinxi/detail'
import discussshiwuxinxiAdd from '../pages/discussshiwuxinxi/add'
import discussxindefenxiangList from '../pages/discussxindefenxiang/list'
import discussxindefenxiangDetail from '../pages/discussxindefenxiang/detail'
import discussxindefenxiangAdd from '../pages/discussxindefenxiang/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'messages',
					component: Messages
				},
				{
					path: 'forum',
					component: Forum
				},
				{
					path: 'forumAdd',
					component: ForumAdd
				},
				{
					path: 'forumDetail',
					component: ForumDetail
				},
				{
					path: 'myForumList',
					component: MyForumList
				},
				{
					path: 'storeup',
					component: Storeup
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'yonghu',
					component: yonghuList
				},
				{
					path: 'yonghuDetail',
					component: yonghuDetail
				},
				{
					path: 'yonghuAdd',
					component: yonghuAdd
				},
				{
					path: 'shiwufenlei',
					component: shiwufenleiList
				},
				{
					path: 'shiwufenleiDetail',
					component: shiwufenleiDetail
				},
				{
					path: 'shiwufenleiAdd',
					component: shiwufenleiAdd
				},
				{
					path: 'shiwuxinxi',
					component: shiwuxinxiList
				},
				{
					path: 'shiwuxinxiDetail',
					component: shiwuxinxiDetail
				},
				{
					path: 'shiwuxinxiAdd',
					component: shiwuxinxiAdd
				},
				{
					path: 'xindefenxiang',
					component: xindefenxiangList
				},
				{
					path: 'xindefenxiangDetail',
					component: xindefenxiangDetail
				},
				{
					path: 'xindefenxiangAdd',
					component: xindefenxiangAdd
				},
				{
					path: 'yinshijilu',
					component: yinshijiluList
				},
				{
					path: 'yinshijiluDetail',
					component: yinshijiluDetail
				},
				{
					path: 'yinshijiluAdd',
					component: yinshijiluAdd
				},
				{
					path: 'jiankangfenxi',
					component: jiankangfenxiList
				},
				{
					path: 'jiankangfenxiDetail',
					component: jiankangfenxiDetail
				},
				{
					path: 'jiankangfenxiAdd',
					component: jiankangfenxiAdd
				},
				{
					path: 'jiankangzhidao',
					component: jiankangzhidaoList
				},
				{
					path: 'jiankangzhidaoDetail',
					component: jiankangzhidaoDetail
				},
				{
					path: 'jiankangzhidaoAdd',
					component: jiankangzhidaoAdd
				},
				{
					path: 'forumtype',
					component: forumtypeList
				},
				{
					path: 'forumtypeDetail',
					component: forumtypeDetail
				},
				{
					path: 'forumtypeAdd',
					component: forumtypeAdd
				},
				{
					path: 'forumreport',
					component: forumreportList
				},
				{
					path: 'forumreportDetail',
					component: forumreportDetail
				},
				{
					path: 'forumreportAdd',
					component: forumreportAdd
				},
				{
					path: 'newstype',
					component: newstypeList
				},
				{
					path: 'newstypeDetail',
					component: newstypeDetail
				},
				{
					path: 'newstypeAdd',
					component: newstypeAdd
				},
				{
					path: 'aboutus',
					component: aboutusList
				},
				{
					path: 'aboutusDetail',
					component: aboutusDetail
				},
				{
					path: 'aboutusAdd',
					component: aboutusAdd
				},
				{
					path: 'systemintro',
					component: systemintroList
				},
				{
					path: 'systemintroDetail',
					component: systemintroDetail
				},
				{
					path: 'systemintroAdd',
					component: systemintroAdd
				},
				{
					path: 'discussshiwuxinxi',
					component: discussshiwuxinxiList
				},
				{
					path: 'discussshiwuxinxiDetail',
					component: discussshiwuxinxiDetail
				},
				{
					path: 'discussshiwuxinxiAdd',
					component: discussshiwuxinxiAdd
				},
				{
					path: 'discussxindefenxiang',
					component: discussxindefenxiangList
				},
				{
					path: 'discussxindefenxiangDetail',
					component: discussxindefenxiangDetail
				},
				{
					path: 'discussxindefenxiangAdd',
					component: discussxindefenxiangAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
