<template>
	<el-menu class="side-bar" :default-openeds="['11']" router background-color="#545c64" text-color="#fff" active-text-color="#ffd04b" :collapse="isCollapse">
		<template v-for="(item,index) in menu">
			<el-menu-item v-if="item.path" :index="item.path">  <i class="el-icon-menu"></i><span>{{item.name}}</span></el-menu-item>
			<el-submenu v-else :index="index + '1'">
				<template slot="title">
					  <i :class="'el-icon-'+item.icon"></i>
					<span>{{item.name}}</span>
				</template>
				<el-menu-item v-for="element in item.children" :index="element.path"><span>{{element.name}}</span></el-menu-item>

			</el-submenu>
		</template>
		<!-- 		<el-submenu index="1">
			<template slot="title">
				<i class="el-icon-location"></i>
				<span>文章管理</span>
			</template>
			<el-menu-item index="/article/release">发布文章</el-menu-item>
			<el-menu-item index="/article/list">
				文章列表
			</el-menu-item>
		</el-submenu>
		<el-menu-item index="/category/list">
			<i class="el-icon-menu"></i>
			<span slot="title">分类管理</span>
		</el-menu-item>
		<el-submenu index="3">
			<template slot="title">
				<i class="el-icon-document"></i>
				<span>标签管理</span>
			</template>
			<el-menu-item index="/tag/list">标签列表</el-menu-item>
		</el-submenu>
		<el-submenu index="4">
			<template slot="title">
				<i class="el-icon-document"></i>
				<span>用户管理</span>
			</template>
			<el-menu-item index="/user/list">用户列表</el-menu-item>
		</el-submenu>
		<el-submenu index="5">
			<template slot="title">
				<i class="el-icon-location"></i>
				<span>管理员管理</span>
			</template>
			<el-menu-item index="/admin/list">
				管理员列表
			</el-menu-item>
		</el-submenu>
		<el-submenu index="6">
			<template slot="title">
				<i class="el-icon-location"></i>
				<span>权限管理</span>
			</template>
			<el-menu-item index="/jurisdiction/character">权限角色</el-menu-item>
		</el-submenu>
		<el-menu-item index="/account/edit">
			<i class="el-icon-menu"></i>
			<span slot="title">账户设置</span>
		</el-menu-item> -->
	</el-menu>
</template>

<script>
	import {mapState} from 'vuex'
	import { Menu } from '@/api/'
	export default {
		data() {
			return {
				menu: []
			}
		},
		created() {
			this.loadMenu();
		},
		computed:{
			...mapState('collapse',['isCollapse']),
			/* show(){
				return this.$store.state.isCollapse;
			} */
		},
		methods: {
			async loadMenu() {
				let id = sessionStorage.role;
				let { status, data } = await Menu.sideMenu({ id });
				if (status) {
					this.menu = data;
				}
			}

		}
	}
</script>

<style lang="less">
	.side-bar:not(.el-menu--collapse) {
	    width: 200px;
	  }
</style>
