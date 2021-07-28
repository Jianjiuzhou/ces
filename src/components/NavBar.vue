<template>
	<div class="nav-bar">
		<div class="left">
			<img width="180" src="../assets/img/common/logo.png" >
			 <i class="white el-icon-s-fold" @click="handleChange"></i>
		</div>
		<el-menu router mode="horizontal" background-color="#31404E" text-color="#fff" active-text-color="#ffd04b">
		  <el-submenu index="3">
		    <template slot="title">
				<el-avatar size='small' :src="userInfo.avatar"></el-avatar>
				<span class="nickname">{{userInfo.username}}</span>
			</template>
			<el-menu-item >消息</el-menu-item>
		    <el-menu-item index="/admin/info">设置</el-menu-item>
		    <el-menu-item @click='handleLogout'>退出</el-menu-item>
		  </el-submenu>
		</el-menu>
	</div>
</template>

<script>
	import {mapState,mapMutations} from 'vuex';
	export default{
		data(){
			return{
				
			}
		},
		created() {
			//当前账户id
			let id = sessionStorage.id;
			this.$store.dispatch('account/loadInfo',id)
		},
		methods:{
			handleLogout(){
				sessionStorage.clear();
				this.$router.replace('/login');
			},
			...mapMutations('collapse',{handleChange:'isChange'}),
			/* handleChange(){
				this.$store.commit('isChange')
			} */
		},
		computed:{
			...mapState('account',{userInfo:'info'}),
			// ...mapState('account',['info']),
			/* show(){
				return this.$store.state.isCollapse;
			}, */

		},
		
	}

</script>

<style lang="less" scoped>
	
	.nav-bar{
		display: flex;
		justify-content: space-between;
		align-items: center;
		background-color: #31404E;
		
		.left{
			display: flex;
			align-items: center;
		}
		.nickname{
			padding-left: 10px;
		}
		.el-menu.el-menu--horizontal{
			border-bottom: 0 ;
		}
	}
</style>
