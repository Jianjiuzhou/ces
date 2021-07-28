<template>
	<div class="bg">
		<el-card class="form-card">
			<div slot="header" class="clearfix">
				<span>登录</span>
			</div>
			<el-form :rules="rules" ref="form" label-position="right" label-width="80px" :model="form">
				<el-form-item label="账号" prop="username">
					<el-input v-model="form.username"></el-input>
				</el-form-item>
				<el-form-item label="密码" prop="password">
					<el-input type="password" v-model="form.password"></el-input>
				</el-form-item>
				<el-form-item label="确认密码"  prop="checkPass">
					<el-input type="password" v-model="form.checkPass"></el-input>
				</el-form-item>
				<el-form-item label="姓名" prop="fullname">
					<el-input v-model="form.fullname"></el-input>
				</el-form-item>
				<el-form-item label="性别">
					<el-radio  v-model="form.sex"  label="男">男</el-radio>
					<el-radio  v-model="form.sex"  label="女">女</el-radio>
				</el-form-item>
				<el-form-item label="手机" prop="tel">
					<el-input v-model="form.tel"></el-input>
				</el-form-item>
				<el-form-item prop="checked">
					<el-checkbox v-model="form.checked">同意本站用户协议</el-checkbox>
				</el-form-item>
				  <el-form-item>
				    <el-button type="primary" @click="handleRegister">注册</el-button>
				  </el-form-item>
			</el-form>
			<div class="action-box">
				 <el-link type="info" href='#/Login'>登录账号</el-link>
				 <el-link type="info" href='#/'>忘记密码?</el-link>
			</div>
		</el-card>
	</div>
</template>

<script>
	import {Admin} from '@/api/';
	export default{
		    data() {
				  var validatePass = (rule, value, callback) => {
				         if (value === '') {
				           callback(new Error('请输入密码'));
				         } else {
				           if (this.form.checkPass !== '') {
				             this.$refs.form.validateField('checkPass');
				           }
				           callback();
				         }
				       };
				       var validatePass2 = (rule, value, callback) => {
				         if (value === '') {
				           callback(new Error('请再次输入密码'));
				         } else if (value !== this.form.password) {
				           callback(new Error('两次输入密码不一致!'));
				         } else {
				           callback();
				         }
				       };
		      return {
				  
		        form: {
		          username: '',
		          password: '',
				  checkPass: '',
				  fullname:'',
				  sex: '男',
				  tel:'',
				  checked:'',
		        },
				rules:{
					username:[
						{ type:'string', required: true, message: '请输入账号名称', trigger: 'blur'},
						{ min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur'},
					],
					password: [
					            { required: true, message: '请输入账号密码', validator: validatePass, trigger: 'blur' },
								{ pattern:/^\d{3,15}$/, message: '长度在 3 到 15 个数字', trigger: 'blur'},
					          ],
					          checkPass: [
					            { required: true, validator: validatePass2, trigger: 'blur' }
					          ],
					fullname:[
						{ type:'string', required: true, message: '请输入姓名', trigger: 'blur'},
						{ min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur'},
					],
					tel:[
						{  required: true, message: '请输入手机号', trigger: 'blur'},
						{ pattern:/^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/, message: '请输入正确的手机号', trigger: 'blur'},
					],
					checked:[
						{ required: true, message: '请同意本站协议', trigger: 'blur'},
					],
				}
		      }
		    },
			methods:{
				handleRegister(){
					// 获取表单数据
					
					//表单验证
					this.$refs.form.validate(async (valid) => {
						if(valid){
							//发ajax
							let {status,msg,data}=await Admin.register({...this.form});
							if(status){
								//缓存数据
								sessionStorage.id=data.id;
								sessionStorage.role=data.role;
								sessionStorage.token=data.token;
								//提示成功
								this.$message.success(msg);
								//跳转页面
								this.$router.replace('/goods/list')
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
		background: url(../../assets/img/register/bg.jpg) top center;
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
