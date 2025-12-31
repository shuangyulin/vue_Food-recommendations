export default {
	baseUrl: 'http://localhost:8080/django407w0gnq/',
	name: '/django407w0gnq',
	indexNav: [
		{
			name: '食物信息',
			url: '/index/shiwuxinxi',
		},
		{
			name: '心得分享',
			url: '/index/xindefenxiang',
		},
		{
			name: '社区论坛',
			url: '/index/forum'
		}, 
		{
			name: '美食资讯',
			url: '/index/news'
		},
		{
			name: '留言板',
			url: '/index/messages'
		},
	],
	cateList: [
		{
			name: '社区论坛',
			refTable: 'forumtype',
			refColumn: 'typename',
		},
		{
			name: '美食资讯',
			refTable: 'newstype',
			refColumn: 'typename',
		},
	]
}
