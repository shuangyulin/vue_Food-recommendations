import Vue from 'vue';
//配置路由
import VueRouter from 'vue-router'
Vue.use(VueRouter);
//1.创建组件
import Index from '@/views/index'
import Home from '@/views/home'
import Login from '@/views/login'
import NotFound from '@/views/404'
import UpdatePassword from '@/views/update-password'
import pay from '@/views/pay'
import register from '@/views/register'
import center from '@/views/center'
	import news from '@/views/modules/news/list'
	import aboutus from '@/views/modules/aboutus/list'
	import shiwuxinxi from '@/views/modules/shiwuxinxi/list'
	import discussxindefenxiang from '@/views/modules/discussxindefenxiang/list'
	import shiwufenlei from '@/views/modules/shiwufenlei/list'
	import forum from '@/views/modules/forum/list'
	import forumtype from '@/views/modules/forumtype/list'
	import discussshiwuxinxi from '@/views/modules/discussshiwuxinxi/list'
	import xindefenxiang from '@/views/modules/xindefenxiang/list'
	import systemintro from '@/views/modules/systemintro/list'
	import yonghu from '@/views/modules/yonghu/list'
	import jiankangzhidao from '@/views/modules/jiankangzhidao/list'
	import jiankangfenxi from '@/views/modules/jiankangfenxi/list'
	import forumreport from '@/views/modules/forumreport/list'
	import yinshijilu from '@/views/modules/yinshijilu/list'
	import messages from '@/views/modules/messages/list'
	import config from '@/views/modules/config/list'
	import newstype from '@/views/modules/newstype/list'


//2.配置路由   注意：名字
export const routes = [{
	path: '/',
	name: '系统首页',
	component: Index,
	children: [{
		// 这里不设置值，是把main作为默认页面
		path: '/',
		name: '系统首页',
		component: Home,
		meta: {icon:'', title:'center', affix: true}
	}, {
		path: '/updatePassword',
		name: '修改密码',
		component: UpdatePassword,
		meta: {icon:'', title:'updatePassword'}
	}, {
		path: '/pay',
		name: '支付',
		component: pay,
		meta: {icon:'', title:'pay'}
	}, {
		path: '/center',
		name: '个人信息',
		component: center,
		meta: {icon:'', title:'center'}
	}
	,{
		path: '/news',
		name: '美食资讯',
		component: news
	}
	,{
		path: '/aboutus',
		name: '关于我们',
		component: aboutus
	}
	,{
		path: '/shiwuxinxi',
		name: '食物信息',
		component: shiwuxinxi
	}
	,{
		path: '/discussxindefenxiang',
		name: '心得分享评论',
		component: discussxindefenxiang
	}
	,{
		path: '/shiwufenlei',
		name: '食物分类',
		component: shiwufenlei
	}
	,{
		path: '/forum',
		name: '社区论坛',
		component: forum
	}
	,{
		path: '/forumtype',
		name: '论坛分类',
		component: forumtype
	}
	,{
		path: '/discussshiwuxinxi',
		name: '食物信息评论',
		component: discussshiwuxinxi
	}
	,{
		path: '/xindefenxiang',
		name: '心得分享',
		component: xindefenxiang
	}
	,{
		path: '/systemintro',
		name: '系统简介',
		component: systemintro
	}
	,{
		path: '/yonghu',
		name: '用户',
		component: yonghu
	}
	,{
		path: '/jiankangzhidao',
		name: '健康指导',
		component: jiankangzhidao
	}
	,{
		path: '/jiankangfenxi',
		name: '健康分析',
		component: jiankangfenxi
	}
	,{
		path: '/forumreport',
		name: '举报记录',
		component: forumreport
	}
	,{
		path: '/yinshijilu',
		name: '饮食记录',
		component: yinshijilu
	}
	,{
		path: '/messages',
		name: '留言板',
		component: messages
	}
	,{
		path: '/config',
		name: '轮播图管理',
		component: config
	}
	,{
		path: '/newstype',
		name: '美食资讯分类',
		component: newstype
	}
	]
	},
	{
		path: '/login',
		name: 'login',
		component: Login,
		meta: {icon:'', title:'login'}
	},
	{
		path: '/register',
		name: 'register',
		component: register,
		meta: {icon:'', title:'register'}
	},
	{
		path: '*',
		component: NotFound
	}
]
//3.实例化VueRouter  注意：名字
const router = new VueRouter({
	mode: 'hash',
	/*hash模式改为history*/
	routes // （缩写）相当于 routes: routes
})
const originalPush = VueRouter.prototype.push
//修改原型对象中的push方法
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}
export default router;
