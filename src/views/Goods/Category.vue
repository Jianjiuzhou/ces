<template>
	<div>
		<el-card>
			<div slot="header">
				<span>商品分类</span>
			</div>
			<el-tree ref="tree" :load="loadNode" lazy  node-key='id' :default-expanded-keys="[1]" :props="defaultProps">
				<span class="custom-tree-node" slot-scope="{ node, data }">
					<div>{{ node.label }}</div>
					<div>
						<el-button :disabled="data.id==1" icon="el-icon-edit" type="text" size="mini"
							@click.stop="openEditDialog(node,data)">
							编辑
						</el-button>
						<el-button icon="el-icon-plus" type="text" size="mini" @click.stop="openAddDialog(node,data)">
							添加
						</el-button>
						<el-button :disabled="data.id==1" icon="el-icon-delete" type="text" size="mini"
							@click.stop="handleRemove(node,data)">
							删除
						</el-button>
					</div>
				</span>
			</el-tree>
		</el-card>

		<!-- 添加分类 -->
		<el-dialog title="添加分类" :visible.sync="addDialogVisible" @close="handleDialogClose('addForm')">
			<el-form ref="addForm" :model="addForm" :rules="rules" label-width="80px">
				<el-form-item label="分类名称" prop="name">
					<el-input v-model="addForm.name"></el-input>
				</el-form-item>
				<el-form-item label="上传照片" prop="img">
					<single-upload :src.sync="addForm.img" upload-action="/api/upload/common"
						remove-action="/api/upload" :headers="header" :data="{ type: 'common' }"></single-upload>
				</el-form-item>
			</el-form>
			<div slot="footer" class="dialog-footer">
				<el-button @click="addDialogVisible = false">取 消</el-button>
				<el-button @click="handleAdd" type="primary">确 定</el-button>
			</div>
		</el-dialog>
		<!-- 编辑分类 -->
		<el-dialog title="编辑分类" :visible.sync="editDialogVisible" @close="handleDialogClose('editForm')">
			<el-form ref="editForm" :model="editForm" :rules="rules" label-width="80px">
				<el-form-item label="分类名称" prop="name">
					<el-input v-model="editForm.name"></el-input>
				</el-form-item>
				<el-form-item label="修改图片" prop="img">
					<single-upload :src.sync="editForm.img" upload-action="/api/upload/common"
						remove-action="/api/upload" :headers="header" :data="{ type: 'common' }"></single-upload>
				</el-form-item>
			</el-form>
			<div slot="footer" class="dialog-footer">
				<el-button @click="editDialogVisible = false">取 消</el-button>
				<el-button @click="handleEdit" type="primary">确 定</el-button>
			</div>
		</el-dialog>
	</div>
</template>

<script>
	import { Category } from '@/api'
	import SingleUpload from "@/components/SingleUpload.vue";
	export default {
		components: {
			SingleUpload,
		},
		data() {
			return {
				header: {
					Authorization: `Bearer ${sessionStorage.token}`,
				},
				addDialogVisible: false,
				editDialogVisible: false,
				tableData: [],
				addForm: {
					name: "",
					pId: '',
					img:'',
				},
				editForm: {
					name: "",
					pId: '',
					img:'',
				},
				rules: {
					name: [
						{ required: true, message: '请输入分类名称', trigger: 'blur' }
					],
					img: [{ required: true, message: "请上传照片", trigger: "blur" }],
				},
				node: {}, //当前操作节点的node对象
				defaultProps: {
					children: 'children',
					label: 'name'
				}
			};
		},
		methods: {
			handleRemove(node,data){
				let {id} =data;
				this.$confirm('此操作将永久删除用户,是否继续?',{type: 'warning'})
				.then(async ()=>{
					let {status,msg}= await Category.remove({id});
					if(status){
						this.$message.success(msg);
						this.$refs.tree.remove(node)
					}else{
						this.$message.error(msg);
					}
				})
				.catch(()=>{
					this.$message.info('取消成功');
				});	
			},
			openAddDialog(node, data) {
				//缓存父级node
				this.node = node;
				//父级id
				this.addForm.pId = data.id;
				//显示弹窗
				this.addDialogVisible = true;
			},
			openEditDialog(node, data) {
				//缓存当前node
				this.node = node;
				//还原表单
				this.editForm = { ...data };
				//显示弹窗
				this.editDialogVisible = true;
			},
			handleEdit() {
				this.$refs.editForm.validate(async (valid) => {
					if (valid) {
						let { status, msg, data } = await Category.edit({ ...this.editForm });
						if (status) {
							//提示成功
							this.$message.success(msg);
							//更新节点
							this.node.data = this.editForm;
							//关闭弹窗
							this.editDialogVisible = false;
						}
					}
				})
			},
			handleAdd() {
				this.$refs.addForm.validate(async (valid) => {
					if (valid) {
						//发ajax
						let { status, msg, data } = await Category.insert({ ...this.addForm });
						if (status) {
							//插入子节点
							this.$refs.tree.append({ ...this.addForm, ...data }, this.node)
							//关闭弹窗
							this.addDialogVisible = false;
							//提示成功
							this.$message.success(msg);
							this.addForm={
								name: "",
								pId: '',
								img:'',
							}
						} else {
							//提示失败
							this.$message.error(msg);
						}
					}
				})
			},
			handleDialogClose(form) {
				this.$refs.[form].clearValidate();
			},
			async loadNode(node, resolve) {
				// node节点对象
				// resolve 生成节点
				
				if (node.level === 0) {
					return resolve([{ id: 1, name: '全部分类' }]);
				}
				//获取父级分类的id
				let { id } = node.data;
				//请求下一级分类
				let { status, data } = await Category.subcate({ pId:id });
				if (status) {
					resolve(data);
				}
			}
		}
	}
</script>

<style>
	.custom-tree-node {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 14px;
		padding-right: 8px;
	}
</style>
