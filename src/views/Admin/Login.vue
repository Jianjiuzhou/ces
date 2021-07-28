<template>
	<div class="bg">
		<el-card class="form-card">
			<div slot="header" class="clearfix">
				<span>登录</span>
			</div>
			<el-form :rules="rules" ref="form" label-position="right" label-width="60px" :model="form">
				<el-form-item label="账号" prop="username">
					<el-input v-model="form.username"></el-input>
				</el-form-item>
				<el-form-item label="密码" prop="password">
					<el-input type="password" v-model="form.password"></el-input>
				</el-form-item>
				  <el-form-item>
				    <el-button type="primary" @click="handleLogin">登录</el-button>
				  </el-form-item>
			</el-form>
			<div class="action-box">
				 <el-link type="info" href='#/Register'>注册账号</el-link>
				 <el-link type="info" href='#/'>忘记密码?</el-link>
			</div>
		</el-card>
	</div>
</template>

<script>
	import {Admin} from '@/api/';
	export default{
		    data() {
		      return {
		        form: {
		          username: '',
		          password: '',
		        },
				rules:{
					username:[
						{ type:'string', required: true, message: '请输入账号名称', trigger: 'blur'},
						{ min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur'},
					],
					password:[
						{ required: true, message: '请输入账号密码', trigger: 'blur'},
						{ pattern:/^\d{3,15}$/, message: '长度在 3 到 15 个数字', trigger: 'blur'},
					],
				}
		      }
		    },
			methods:{
				handleLogin(){
					// 获取表单数据
					
					//表单验证
					this.$refs.form.validate(async (valid) => {
						if(valid){
							//发ajax
							let {status,msg,data}=await Admin.login({...this.form});
							if(status){
								//缓存数据
								sessionStorage.id=data.id;
								sessionStorage.role=data.role;
								sessionStorage.token=data.token;
								//提示成功
								this.$message.success(msg);
								//跳转页面
								this.$router.replace('/user/list')
							}else{
								//提示失败
								this.$message.error(msg);
							}	
							
						}
					})
					
					
				}
			}
	}
</script>

<style lang="less" scoped>
	.bg {
		width: 100vw;
		height: 100vh;
		background: url(../../assets/img/login/bg.jpg) top center;
		background-size: cover;
	}

	.form-card{
		position: absolute;
		top: 50%;
		right: 100px;
		transform: translateY(-50%);
		width: 360px;
		.action-box{
			display: flex;
			justify-content: space-between;
		}
		
	}
</style>
