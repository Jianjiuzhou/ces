<template>
	<div>
		<el-card class="form-card">
			<div slot="header" class="clearfix">
				<span>管理员列表</span>
			</div>
			<el-table :data="tableData">

				<el-table-column prop="id" label="#">
				</el-table-column>
				<el-table-column prop="avatar" label="头像">
					<template slot-scope="scope">
						<img width="30" :src="scope.row.avatar">
					</template>
				</el-table-column>
				<el-table-column prop="username" label="账号">
				</el-table-column>
				<el-table-column prop="fullname" label="姓名">
				</el-table-column>
				<el-table-column prop="sex" label="性别">
				</el-table-column>
				<el-table-column prop="tel" label="手机">
				</el-table-column>
				<el-table-column prop="role_name" label="角色">
					<template slot-scope="scope">
						<el-tag :type="scope.row.role_name === '超级管理员' ? 'danger' : ''">{{ scope.row.role_name }}
						</el-tag>
					</template>
				</el-table-column>

				<el-table-column prop="login_time" label="上次登录">
				</el-table-column>

				<el-table-column prop="login_count" label="登陆次数">
				</el-table-column>

				<el-table-column label="操作" width="180">
					<template slot-scope="scope">
						<el-button @click="openEditDialog(scope.row)" icon="el-icon-edit" size="mini" type="primary"
							plain>
							编辑
						</el-button>

						<el-button icon="el-icon-delete" size="mini" type="danger" plain
							@click='handleRemove(scope.row.id,scope.$index)'></el-button>
					</template>
				</el-table-column>

			</el-table>
		</el-card>
		<!-- 编辑角色 -->
		<el-dialog title="修改信息" :visible.sync="editDialogVisible" @close="handleDialogClose">
			<el-form ref="editForm" :model="editForm" :rules="rules" label-width="80px">
				<el-form-item label="姓名" prop="fullname">
					<el-input v-model="editForm.fullname"></el-input>
				</el-form-item>
				<el-form-item prop="sex" label="性别">
					<el-radio v-model="editForm.sex" label="男">男</el-radio>
					<el-radio v-model="editForm.sex" label="女">女</el-radio>
				</el-form-item>
				<el-form-item label="手机" prop="tel">
					<el-input v-model="editForm.tel"></el-input>
				</el-form-item>
				<el-form-item label="权限" prop="role">
					<el-select placeholder="请选择" v-model="editForm.role">
						<el-option v-for="item in roleOptions" :key="item.id" :label="item.name" :value="item.id">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="头像" prop="avatar">
					<single-upload :src.sync="editForm.avatar" upload-action="/api/upload/common"
						default-image="http://localhost:3003/images/avatar/default.jpg" remove-action="/api/upload"
						:headers="header" :data="{ type: 'avatar' }">
					</single-upload>
				</el-form-item>
			</el-form>
			<span slot="footer" class="dialog-footer">
				<el-button @click="editDialogVisible = false">取 消</el-button>
				<el-button @click="handleEdit" type="primary">保 存</el-button>
			</span>
		</el-dialog>
	</div>
</template>

<script>
	import SingleUpload from "@/components/SingleUpload.vue";
	import { User } from '@/api';
	import { Role } from '@/api';
	export default {
		components: {
			SingleUpload,
		},
		data() {
			return {
				header: {
					Authorization: `Bearer ${sessionStorage.token}`,
				},
				editDialogVisible: false,
				editForm: {},
				tableData: [],
				roleOptions: [],
				rules: {
					fullname: [
						{ required: true, message: '请输入昵称', trigger: 'blur' },
						{ min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' },
					],
					tel: [
						{ required: true, message: '请输入手机号', trigger: 'blur' },
						{
							pattern: /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/,
							message: '请输入正确的手机号',
							trigger: 'blur'
						},
					],
					sex: [{ required: true, message: "请选择性别", trigger: "change" }],
					email: [
						{ required: true, message: '请输入邮箱', trigger: 'blur' },
						{
							pattern: /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/,
							message: '请输入正确的邮箱',
							trigger: 'blur'
						}
					],
					role: [{ required: true, message: "请选择权限", trigger: "blur" }],
					avatar: [
						{ required: true, message: '请添加头像', trigger: 'blur' },
					]
				},
			}
		},
		created() {
			this.loadList();
			this.loadRoleOptions();
		},
		methods: {
			async loadList() {
				let { status, data } = await User.list();
				if (status) {
					this.tableData = data;
				}
			},
			async loadRoleOptions() {
				let { status, data } = await Role.list()
				if (status) {
					this.roleOptions = data;
				}
			},
			handleRemove(id, i) {
				this.$confirm('此操作将永久删除用户,是否继续?', { type: 'warning' })
					.then(async () => {
						let { status, msg } = await User.remove({ id });
						if (status) {
							this.$message.success('删除成功!');
							//更新dom
							this.tableData.splice(i, 1);
						}
					})
					.catch(() => {
						this.$message.info('取消成功!');
					});
			},
			handleDialogClose() {
				this.$refs.editForm.clearValidate()
			},
			openEditDialog(role) {
				this.editForm = { ...role };
				this.editDialogVisible = true;
			},
			handleEdit() {
				this.$refs.editForm.validate(async (valid) => {
					if (valid) {
						//发ajax
						// let { status, msg } = await User.edit({ ...this.editForm });
						let { status, msg } = await this.$store.dispatch("account/updateInfo", { ...this
							.editForm });
						if (status) {
							this.$message.success('修改成功!');
							this.editDialogVisible = false;
							this.loadList();
						} else {
							this.$message.error('修改失败!');
						}
					}
				})
			},
		}
	}
</script>

<style lang="less" scoped>
	.edit {
		display: flex;
		justify-content: space-between;
	}
</style>
