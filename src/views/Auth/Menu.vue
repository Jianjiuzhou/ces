<template>
	<div>
		<el-card>
			<div slot="header" class="clearfix">
				<span>菜单权限</span>
			</div>
			<el-alert show-icon title="Tips" type="warning" :closable="false">
				<div>设置后台管理系统的左侧菜单，目前至多支持两层菜单，三层以上菜单将不会显示。</div>
			</el-alert>
			<div class="main-tree">
				<el-tree :props="defaultProps" lazy :load="loadNode" ref="tree" :default-expanded-keys="[1]"
					node-key="id">
					<div class="custom-tree-node" slot-scope="{ node, data }">
						<div>{{ node.label }}</div>
						<div>
							<el-popover placement="left" width="200" trigger="hover" style="margin-right: 10px;">
								<i style="font-size: 30px;" :class="'el-icon-'+data.icon"></i>
								<el-button slot="reference" :icon="'el-icon-'+data.icon" @click.stop="openIconDialog(data.id,node)"
									:disabled="data.id === 1" type="text" size="mini">
									图标
								</el-button>
							</el-popover>
							<el-button @click.stop="openEditDialog(node, data)" :disabled="data.id === 1"
								icon="el-icon-edit" type="text" size="mini">
								编辑
							</el-button>
							<el-button @click.stop="openAddDialog(node, data)" icon="el-icon-circle-plus-outline"
								type="text" size="mini">
								添加
							</el-button>
							<el-button @click.stop="handleDelete(node, data)" :disabled="data.id === 1"
								icon="el-icon-delete" type="text" size="mini">
								删除
							</el-button>
							<span class="show-num">显示序号：</span>
							<el-tag empty-text="0" v-if="data.order" size="mini">{{data.order}}</el-tag>
							<el-tag style="margin-right: 20px;" v-else size="mini">0</el-tag>
						</div>
					</div>
				</el-tree>

				<!-- 编辑 -->
				<el-dialog title="编辑节点" :visible.sync="editDialogVisible" @closed="handleDialogClose('editForm')">
					<el-form label-width="90px" :model="editForm" ref="editForm" :rules="rules">
						<el-form-item label="菜单名称" prop="name">
							<el-input v-model="editForm.name"></el-input>
						</el-form-item>
						<el-form-item label="组件名称" prop="component">
							<el-input v-model="editForm.component" placeholder="指定此菜单对应的组件名称"></el-input>
						</el-form-item>
						<el-form-item label="链接地址" prop="path">
							<el-input v-model="editForm.path" placeholder="指定此菜单的链接地址,选填"></el-input>
						</el-form-item>
						<el-form-item label="显示顺序" prop="order">
							<el-input v-model="editForm.order"></el-input>
						</el-form-item>
					</el-form>
					<span slot="footer" class="dialog-footer">
						<el-button @click="editDialogVisible = false">取消</el-button>
						<el-button type="primary" @click="handleSave">确定</el-button>
					</span>
				</el-dialog>
				<!-- 添加 -->
				<el-dialog title="添加节点" :visible.sync="addDialogVisible" @closed="handleDialogClose('addForm')">
					<el-form label-width="90px" :model="addForm" ref="addForm" :rules="rules">
						<el-form-item label="菜单名称" prop="name">
							<el-input v-model="addForm.name"></el-input>
						</el-form-item>
						<el-form-item label="组件名称" prop="component">
							<el-input v-model="addForm.component" placeholder="指定此菜单对应的组件名称"></el-input>
						</el-form-item>
						<el-form-item label="链接地址" prop="path">
							<el-input v-model="addForm.path" placeholder="指定此菜单的链接地址,选填"></el-input>
						</el-form-item>
						<el-form-item label="显示顺序" prop="order">
							<el-input v-model="addForm.order"></el-input>
						</el-form-item>
					</el-form>
					<span slot="footer" class="dialog-footer">
						<el-button @click="addDialogVisible = false">取消</el-button>
						<el-button type="primary" @click="handleAdd">确定</el-button>
					</span>
				</el-dialog>
				<!-- 图标 -->
				<el-dialog title="选择图标" :visible.sync="iconDialogVisible" class="icon-dialog">
					<el-form label-width="90px">
						<div>
							<ul class="icon_box">
								<li :class="{action:checkedNum == index}" v-for="(item,index) in iconForm"
									:key="item.id" @click=hanleSelectIcon(item.id,index,item.name)>
									<div :class="'el-icon-'+item.name"></div>
									<div>el-icon-{{item.name}}</div>
								</li>
							</ul>
						</div>
						<el-pagination class="pagination" :total="total" background layout="prev, pager,next"
							@current-change="handleCurrentChange">
						</el-pagination>
					</el-form>
					<span slot="footer" class="dialog-footer">
						<el-button @click="iconDialogVisible = false">取消</el-button>
						<el-button type="primary" @click="handleSiteIcon">确定</el-button>
					</span>
				</el-dialog>
			</div>
		</el-card>
	</div>
</template>

<script>
	import { Menu } from "@/api/";
	export default {
		data() {
			return {
				total:-1,
				checkedNum: -1,
				editDialogVisible: false, //编辑窗口
				addDialogVisible: false, //添加窗口
				iconDialogVisible: false, //图标窗口
				defaultProps: {
					label: "name",
				},
				editForm: {},
				addForm: {
					pId: "",
					name: "",
					component: "",
					path: "",
					order: "",
				},
				siteForm:{
					id:"",
					icon:"",
					name:"",
				},
				pageNum: {
					pageSize: 30,
					pageIndex: 1,
				},
				iconForm: [],
				node: {}, //缓存节点
				rules: {
					name: [
						{ type: 'string', required: true, message: '请填写菜单名称', trigger: 'blur' },
					],
					order: [
						{ required: true, message: '请填写排序序号', trigger: 'blur' },
						{ pattern: /^\d{1,}$/, message: "请填写数字!", trigger: 'blur' }
					]
				},
			}
		},
		created() {

		},
		methods: {
			async loadNode(node, resolve) {
				// node 节点对象  resolve 生成节点
				if (node.level === 0) {
					return resolve([{ id: 1, name: "全部菜单" }]);
				}
				//获取父级分类的id
				let { id } = node.data;
				// 请求下一级分类
				let { status, data } = await Menu.subcate({ pId: id });
				if (status) {
					resolve(data);
				}
			},
			// 清空表单验证效果和内容
			handleDialogClose(from) {
				this.$refs[form].resetFields();

			},
			// 打开编辑页面
			openEditDialog(node, data) {
				this.node = node;
				this.editForm = { ...data };
				this.editDialogVisible = true;
			},
			// 保存编辑内容
			handleSave() {
				this.$refs.editForm.validate(async (valid) => {
					if (valid) {
						let { status } = await Menu.edit({ ...this.editForm });
						if (status) {
							this.$message.success("保存成功!");
							this.node.data = this.editForm;
							this.editDialogVisible = false;
						} else {
							this.$message.error("保存失败!");
						}
					}
				});
			},
			// 添加窗口
			openAddDialog(node, data) {
				this.node = node;
				this.addForm.pId = data.id;
				this.addDialogVisible = true;
			},
			// 添加子分类
			handleAdd() {
				this.$refs.addForm.validate(async (valid) => {
					if (valid) {
						let { status, data } = await Menu.insert({ ...this.addForm });
						if (status) {
							this.$message.success("保存成功!");
							this.$refs.tree.append({ ...this.addForm, ...data }, this.node);
							this.addDialogVisible = false;
						} else {
							this.$message.error("保存失败!");
						}
					}
				});
			},
			// 删除子分类
			handleDelete(node, data) {
				let { id } = data;
				this.$confirm("此操作将永久删除分类，是否继续？", {
						type: "warning",
					})
					.then(async () => {
						let { status } = await Menu.remove({ id });
						if (status) {
							this.$message.success("删除成功!");
							//删除节点 更新dom
							this.$refs.tree.remove(node);
						} else {
							this.$message.error("删除失败!");
						}
					})
					.catch(() => {
						this.$message.info("取消成功");
					});
			},
			// 图标
			async loadIcon() {
				let { status, icons ,total} = await Menu.getIcon({ ...this.pageNum });
				if (status) {
					this.iconForm = icons;
					this.total=total
					console.log(total)
				}
			},
			// 获取菜单id
			openIconDialog(id,node) {
				this.loadIcon();
				this.node = node;
				this.siteForm.id = id;
				this.iconDialogVisible = true;
			},
			// 分页器
			handleCurrentChange(val) {
				this.pageNum.pageIndex = val;
				this.loadIcon();
			},
			// 获取图标id
			hanleSelectIcon(id, index,name) {
				this.checkedNum = index;
				this.siteForm.icon = id;
				this.siteForm.name = name;
			},
			// 修改子菜单图标
			async handleSiteIcon(){
				let {status} = await Menu.setIcon({...this.siteForm});
				if(status){
					this.$message.success("修改成功!");
					this.node.data.icon = this.siteForm.name;
					this.iconDialogVisible = false;
				}else{
					this.$message.error("修改失败!");
				}
			}
		}
	}
</script>

<style lang="less">
	.main-tree {
		margin-top: 20px;

		.show-num {
			margin-left: 10px;
		}

		.icon-dialog {
			.el-dialog {
				width: 1400px;
			}

			.pagination {
				display: flex;
				justify-content: flex-end;
				margin-top: 20px;
			}

			.icon_box {
				list-style: none;
				margin: 0;
				padding: 0;
				border-left: 1px solid #eee;
				border-top: 1px solid #eee;
				display: flex;
				justify-content: space-around;
				align-items: center;
				flex-wrap: wrap;

				li {
					width: 130px;
					height: 110px;
					border-right: 1px solid #eee;
					border-bottom: 1px solid #eee;
					text-align: center;
					font-size: 12px;
					box-sizing: border-box;
					padding: 0 10px;

					&:hover {
						color: dodgerblue;
						cursor: pointer;
					}

					div:first-child {
						font-size: 30px;
						margin-top: 20px;
						margin-bottom: 15px;
					}

				}

				.action {
					background-color: dodgerblue;
					color: white;
				}
				.action:hover {
					background-color: dodgerblue;
					color: white;
				}
			}
		}

		.custom-tree-node {
			flex: 1;
			display: flex;
			align-items: center;
			justify-content: space-between;
			font-size: 14px;
			padding-right: 8px;

		}
	}
</style>
