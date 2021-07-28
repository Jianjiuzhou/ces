<template>
	<el-card class="box-card">
		<div slot="header">
			<span>订单列表</span>
		</div>
		<el-table :data="tableData" style="width: 100%">
			<el-table-column label="#" width="670">
				
				<template slot-scope="scope">
					<div class="table-id">
							<p style="width: 50px;">
								{{scope.row.id}}
							</p>
							<el-table :data="scope.row.goodsList" style="width: 100%">
								<el-table-column label="商品" width="400">
									<template slot-scope="scope">
										<div class="table-photo" >
												<img height="80" :src="scope.row.img_md">
											<div style="margin-left: 20px;">
												<p>{{scope.row.name}}</p>
											</div>
										</div>
										</template>
								</el-table-column>
								<el-table-column label="价格" prop="goods_price"  width="100">
								</el-table-column>
								<el-table-column label="数量" prop="goods_num" width="100">
								</el-table-column>
							</el-table>
					</div>
				</template>
				
			</el-table-column>

			<el-table-column prop="payment" label="付款总额">
			</el-table-column>

			<el-table-column prop="create_time" label="下单时间">
			</el-table-column>
			<el-table-column prop="status" label="状态">
			</el-table-column>
			<el-table-column label="操作">
				<template slot-scope="scope">
						<el-button size="mini" icon="el-icon-edit" type="primary" plain></el-button>
				</template>
			</el-table-column>
		</el-table>
	</el-card>
</template>

<script>
	import { Order } from '@/api';

	export default {
		data() {
			return {
				tableData: [],
			}
		},
		created() {
			// 获取列表数据
			this.loadList();
		},
		methods: {
			next() {

			},
			async loadList() {
				let { status, data } = await Order.list({status:'all',pageSize:200,pageIndex:1});
				if (status) {
					this.tableData = data;
					console.log(this.tableData)
				}
			},

			handleRemove() {
				this.$confirm('此操作将永久删除该文章, 是否继续?', {
						type: 'warning'
					})
					.then(() => {
						// 删除
					});
			}
		}
	}
</script>

<style>
	.table-id{
		display: flex;
		align-items: center;
	}
	.table-photo {
		display: flex;
		align-items: center;
	}
</style>
