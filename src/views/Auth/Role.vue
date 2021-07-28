<template>
	<div class="role">
		<div class="list">
			<div class="left">
			<el-card class="admin-list">
				<div slot="header" class="header">
					<span>角色列表</span>
					<el-button icon="el-icon-circle-plus-outline" type="primary" plain @click="addDialogVisible = true">
						添加角色
					</el-button>
				</div>
				<el-table :data="tableData" style="width: 100%">
					<el-table-column prop="id" label="#"></el-table-column>
					<el-table-column prop="name" label="角色">
						<template slot-scope="scope">
							<el-tag size="medium" :type="scope.row.name==='超级管理员'?'danger':''">{{ scope.row.name }}
							</el-tag>
						</template>
					</el-table-column>
					<el-table-column label="操作">
						<template slot-scope="scope">
							<el-button @click="openEditDialog(scope.row)" :disabled="scope.row.id==1"
								icon="el-icon-edit" size="mini" type="primary" plain>
							</el-button>
							<el-button @click='handleRemove(scope.row.id,scope.$index)' :disabled="scope.row.id==1"
								icon="el-icon-delete" size="mini" type="danger" plain>
							</el-button>
								<el-button icon="el-icon-setting" size="mini" type="primary" plain
									@click="handleSite(scope.row.id,scope.row.name)"></el-button>
						</template>
					</el-table-column>
				</el-table>
			</el-card>	
			</div>
			
			<div class="right">
				<el-card class="box-card" v-for="(item,index) in btnMenu">
					<div slot="header" class="title clearfix">
						<span class="el-icon-chat-square">&nbsp;{{item.name}}</span>
						<el-switch style="float: right;" v-model="item.checked" active-color="#409eff"
							inactive-color="#d6d0de" @change="handleChecked(item,item.id)">
						</el-switch>
					</div>
					<div class="item">
						<div class="text clearfix" v-for="element in item.children">
							<span class="">&nbsp;{{element.name}}</span>
							<el-switch @click="handleChecked" style="float: right;" v-model="element.checked"
								active-color="#409eff" inactive-color="#d6d0de"
								@change="handleSubChecked(item,element.id,element)">
							</el-switch>
						</div>
					</div>
				</el-card>
			</div>
			<!-- 添加角色 -->
			<el-dialog title="添加角色" :visible.sync="addDialogVisible" @close="handleDialogClose('addForm')">
				<el-form ref="addForm" :model="addForm" :rules="rules" label-width="80px">
					<el-form-item label="角色名称" prop="name">
						<el-input v-model="addForm.name"></el-input>
					</el-form-item>
				</el-form>
				<span slot="footer" class="dialog-footer">
					<el-button @click="addDialogVisible = false">取 消</el-button>
					<el-button @click="handleAdd" type="primary">确 定</el-button>
				</span>
			</el-dialog>
			<!-- 编辑角色 -->
			<el-dialog title="编辑角色" :visible.sync="editDialogVisible" @close="handleDialogClose('editForm')">
				<el-form ref="editForm" :model="editForm" :rules="rules" label-width="80px">
					<el-form-item label="角色名称" prop="name">
						<el-input v-model="editForm.name"></el-input>
					</el-form-item>
				</el-form>
				<span slot="footer" class="dialog-footer">
					<el-button @click="editDialogVisible = false">取 消</el-button>
					<el-button @click="handleEdit" type="primary">保 存</el-button>
				</span>
			</el-dialog>
		</div>
	</div>

</template>

<script>
	import { Role } from "@/api/";

	export default {
		data() {

			return {
				addDialogVisible: false,
				editDialogVisible: false,
				tableData: [],
				btnMenu: [], //权限按钮菜单
				addForm: {
					id: '',
					name: "",
				},
				editForm: {
					id: '',
					name: "",
				},
				rules: {
					name: [
						{ required: true, message: '请输入角色名称', trigger: 'blur' }
					]
				}
			}
		},
		created() {
			this.loadList();
		},
		methods: {
			async loadList() {
				let { status, data } = await Role.list()
				if (status) {
					this.tableData = data;
				}
			},
			handleAdd() {
				this.$refs.addForm.validate(async (valid) => {
					if (valid) {
						//发ajax
						let { status, msg, data } = await Role.insert({ ...this.addForm });
						if (status) {
							//提示成功
							this.addDialogVisible = false;
							this.tableData.push({ ...data, ...this.addForm })
							this.$message.success(msg);
							this.addForm = {
								id: '',
								name: "",
							}
						} else {
							//提示失败
							this.$message.error(msg);
						}
					}
				})
			},
			handleRemove(id, i) {
				this.$confirm('此操作将永久删除用户,是否继续?', { type: 'warning' })
					.then(async () => {
						let { status, msg } = await Role.remove({ id });

						if (status) {
							this.$message.success('删除成功!');
							//更新dom
							this.tableData.splice(i, 1);
						}
					})
					.catch(() => {
						this.$message.info('取消成功');
					});
			},

			//打开弹窗
			openEditDialog(role) {
				this.editForm = { ...role };
				this.editDialogVisible = true;
			},
			// 清除表单验证效果
			handleDialogClose(form) {
				this.$refs[form].clearValidate();
			},
			handleEdit() {
				this.$refs.editForm.validate(async (valid) => {
					if (valid) {
						//发ajax
						let { status, msg } = await Role.update({ ...this.editForm });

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
			// 获取菜单按钮选项
			async handleSite(id, name) {
				this.editForm.id = id;
				this.editForm.name = name;
				let { status, data } = await Role.site({ id });
				if (status) {
					this.btnMenu = data;
				}
			},
			// 更新菜单选项
			async handleSubChecked(item, id, element) {
				item.checked = item.children.some((element) => { return element.checked == true });
				if (element.checked) {
					let { status } = await Role.addSite({ role_id: this.editForm.id, menu_id: id });
				} else {
					let { status } = await Role.removeSite({ role_id: this.editForm.id, menu_id: id });
				}
				if(item.checked){
					// 父级
					let { status } = await Role.addSite({ role_id: this.editForm.id, menu_id: item.id });
				}else{
					let { status } = await Role.removeSite({ role_id: this.editForm.id, menu_id: item.id });
				}
			
			},
			 async handleChecked(item, id) {
				item.children.forEach(async (element) => {
					element.checked = item.checked;
					if (item.checked === true) {
						// 子级
						let { status } = await Role.addSite({ role_id: this.editForm.id, menu_id: element.id });
					} else {
						let { status } = await Role.removeSite({ role_id: this.editForm.id, menu_id: element.id });
					}
				});
				if (item.checked === true) {
					// 父级
					let { status } = await Role.addSite({ role_id: this.editForm.id, menu_id: id });
				} else {
					let { status } = await Role.removeSite({ role_id: this.editForm.id, menu_id: id });
				}
			
			
			
			}
		},
	}
</script>

<style lang="less" scoped>
	.list {
		display: flex;
		justify-content: flex-start;

		.left {
			width: 50%;
		}

		.right {
			width: 50%;
			margin-left: 15px;

			.box-card {
				margin-bottom: 15px;
			}

			.title {
				font-size: 14px;
				color: #409eff;
			}

			.text {
				font-size: 12px;
				color: #888;
				padding: 5px 0;
			}
		}
		.admin-list {
			width: 700px;
		
			.header {
				display: flex;
				align-items: center;
				justify-content: space-between;
			}
		}
	}
</style>
