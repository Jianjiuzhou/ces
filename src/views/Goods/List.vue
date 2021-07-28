<template>
	<el-card class="box-card">
		<div slot="header">
			<span>商品列表</span>
		</div>
		<el-table :data="tableData" style="width: 100%">

			<el-table-column label="商品名称" width="600">
				<template slot-scope="scope">
					<div class="table-photo">
						<div>
							<img height="80" :src="scope.row.img_md">
						</div>
						<div style="margin-left: 20px;">
							<p>{{ scope.row.name }}</p>
							<p>商品货号: {{ scope.row.articleNo }}</p>
						</div>
					</div>

				</template>

			</el-table-column>

			<el-table-column prop="price" label="价格">
			</el-table-column>

			<el-table-column prop="inventory" label="库存">
			</el-table-column>
			<el-table-column prop="create_time" label="发布时间">
			</el-table-column>
			<el-table-column label="操作">
				<template slot-scope="scope">
					<el-link :href="`#/goods/edit/${scope.row.id}`" class="am-margin-right-sm" type="primary">
						<el-button size="mini" icon="el-icon-edit" type="primary" plain>编辑</el-button>
					</el-link>
					<el-button @click='handleRemove(scope.row.id,scope.$index)'size="mini" icon="el-icon-delete" type="danger" plain>删除
					</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination
		@current-change="handleCurrentChange"
        @size-change="handleSizeChange" 
		background
		layout="prev, pager,next,sizes,total"
		:total='total'
		:page-sizes="[4, 8, 16, 32]"
		:page-size="4"
		style="text-align: right;">
		</el-pagination>
	</el-card>
</template>

<script>
	import { Goods } from '@/api';

	export default {
		data() {
			return {
				total:0,
				pageNum: {
				  pageSize: 4,
				  pageIndex: 1,
				},
				tableData: [],
			}
		},
		created() {
			// 获取列表数据
			this.loadList();
		},
		methods: {
			async loadList() {
				let { status, goods, total } = await Goods.list({ ...this.pageNum });
				if (status) {
					this.tableData = goods;
					this.total=total
				}
			},
			//按页数获取商品
			handleCurrentChange(val) {
			  this.pageNum.pageIndex = val;
			  this.loadList();
			},
			//按照多少条获取商品
			handleSizeChange(val) {
			  this.pageNum.pageSize = val;
			  this.loadList();
			},
			handleRemove(id,i){
				this.$confirm('此操作将永久删除用户,是否继续?',{type: 'warning'})
				.then(async ()=>{
					let {status}= await Goods.remove({id});
					if(status){
						this.$message.success('删除成功!');
						//更新dom
						this.tableData.splice(i,1);
						this.loadList();
					}
				})
				.catch(()=>{
					this.$message.info('取消成功!');
				});
			}
			
		}
	}
</script>

<style>
	.table-photo {
		display: flex;
		align-items: center;
	}
</style>
