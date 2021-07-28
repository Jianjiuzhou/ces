import Vue from 'vue'
import VueRouter from 'vue-router'
import { Notification } from 'element-ui';
Vue.use(VueRouter)

//导入页面级组件
import Login from '@/views/Admin/Login.vue';
import Register from '@/views/Admin/Register.vue';
import Layout from '@/components/Layout.vue';
const routes = [{
		path: '/Login',
		alias: '/', //别名
		name: 'Login',
		component: Login,
	},
	{
		path: '/Register',
		name: 'Register',
		component: Register,
	},
	{
		path: '/Goods/',
		name: 'Goods',
		component: Layout,
		meta: { requiresAuth: true },
		children: [{
				path: 'List',
				name: 'GoodsList ',
				component: () => import('@/views/Goods/List.vue'),
			},
			{
				path: 'Category',
				name: 'GoodsCategory ',
				component: () => import('@/views/Goods/Category.vue'),
			},
			{
				path: 'Release',
				name: 'GoodsRelease ',
				component: () => import('@/views/Goods/Release.vue'),
			},
			{
				path: 'edit/:id',
				name: 'GoodsEdit',
				component: () => import("@/views/Goods/Edit.vue"),
				props:true,
			},
		]
	},
	{
		path: '/Order/',
		name: 'Order',
		component: Layout,
		meta: { requiresAuth: true },
		children: [{
			path: 'List',
			name: 'OrderList ',
			component: () => import('@/views/Order/List.vue'),
		}, ]
	},
	{
		path: '/User/',
		name: 'User',
		component: Layout,
		meta: { requiresAuth: true },
		children: [{
				path: 'List',
				name: 'UserList ',
				component: () => import('@/views/User/List.vue'),
			},
			{
				path: 'Info',
				name: 'UserInfo ',
				component: () => import('@/views/User/Info.vue'),
			},
		]
	},
	{
		path: '/Auth/',
		name: 'Auth',
		component: Layout,
		meta: { requiresAuth: true },
		children: [{
				path: 'Role',
				name: 'AuthRole',
				component: () => import('@/views/Auth/Role.vue'),
				/* children:[{
					path:'/Config',
					name: 'AuthRoleConfig',
					component: () => import('@/views/Auth/Role/Config.vue'),
				}] */
			},
			{
				path: 'Menu',
				name: 'AuthMenu ',
				component: () => import('@/views/Auth/Menu.vue'),
			},
		]
	},

]

const router = new VueRouter({
	routes
})

export default router
