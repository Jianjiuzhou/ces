<template>
	<div>
		<el-card class="box-card">
			<div slot="header">
				<span>发布商品</span>
			</div>
			<el-form ref="form" :model="form" label-width="100px" :rules="rules" label-position="left">
				<el-form-item label="商品分类" prop="cate_1st">
					<el-col :span="6">
						<el-select v-model="form.cate_1st" placeholder="请选择商品一级分类">
							<el-option v-for="item in options_1st" :key="item.id" :label="item.name" :value="item.id">
							</el-option>
						</el-select>
					</el-col>
					<el-col :span="6">
						<el-select v-model="form.cate_2nd" placeholder="请选择商品二级分类">
							<el-option v-for="item in options_2nd" :key="item.id" :label="item.name" :value="item.id">
							</el-option>
						</el-select>
					</el-col>
					<el-col :span="6">
						<el-select v-model="form.cate_3rd" placeholder="请选择商品三级分类">
							<el-option v-for="item in options_3rd" :key="item.id" :label="item.name" :value="item.id">
							</el-option>
						</el-select>
					</el-col>
				</el-form-item>
				<el-form-item label="商品名称" prop="name" style="width: 1050px;">
					<el-input v-model="form.name"></el-input>
					<span class="hint">商品标题名称长度至少3个字符，最长200个汉字</span>
				</el-form-item>
				<el-form-item label="商品卖点" prop="hotPoint" style="width: 1050px;">
					<el-input v-model="form.hotPoint" type="textarea"></el-input>
					<span class="hint">商品卖点不能超过140个汉字</span>
				</el-form-item>
				<el-form-item label="商品价格" prop="price">
					<el-input v-model.number="form.price" class="price" style="width: 300px;">
						<template slot="append">元</template>
					</el-input><br />
					<span class="hint">价格必须是0-999999之间的数字，且不能高于市场价</span><br />
					<span class="hint">此价格为商品实际销售价格，如果商品存在规格，改价格显示最低价格</span>
				</el-form-item>
				<el-form-item label="市场价" prop="marketPrice">
					<el-input v-model.number="form.marketPrice" class="price" style="width: 300px;">
						<template slot="append">元</template>
					</el-input><br />
					<span class="hint">价格必须是0-999999之间的数字，此价格仅为市场参考价，请根据实际情况认真填写</span>
				</el-form-item>
				<el-form-item label="成本价" prop="cost">
					<el-input v-model.number="form.cost" class="price" style="width: 300px;">
						<template slot="append">元</template>
					</el-input><br />
					<span class="hint">价格必须是0-999999之间的数字，此价格为商户对所销售的商品的实际成本价进行备注记录，非必填选项，不会在前台销售页面中显示</span>
				</el-form-item>
				<el-form-item label="折扣">
					<el-input v-model.number="form.discount" class="price" style="width: 300px;" readonly>
						<template slot="append">折</template>
					</el-input><br />
					<span class="hint">根据销售价与市场价比例自动生成不需要编辑</span>
				</el-form-item>
				<el-form-item label="商品库存" prop="inventory">
					<el-input v-model.number="form.inventory" class="price" style="width: 300px;">
						<template slot="append">件</template>
					</el-input><br />
					<span class="hint">库存必须是0-999999之间的整数</span><br />
					<span class="hint">若启动了库存配置，则系统自动计算商品的总数，此处无需卖家填写</span>
				</el-form-item>
				<el-form-item label="商品货号" prop="articleNo" style="width: 1050px;">
					<el-input v-model="form.articleNo" class="price" style="width: 300px;"></el-input><br />
					<span class="hint">商品货号是商家管理商品的编号，买家不可见</span><br />
					<span class="hint">最多输入20个字符，只支持输入中文、字母、数字、_、/、-和小数点</span>
				</el-form-item>
				<el-form-item label="商品主图" prop="img_lg">
					<span class="hint">上传商品默认主图，如多规格时将默认图片或分规格上传规格主图，支持jpg、if、png格式上传或从图片空间选中，建议使用尺寸
						800*800像素以上，大小不超过1M的正方形图片，上传后的图片将自动保存在图片空间的默认分类中</span>
					<single-upload default-image="http://localhost:3003/images/avatar/default.jpg"
						:src.sync="form.img_md" upload-action="/api/upload/goods" remove-action="/api/upload"
						:headers="header" @success="loadPhoto($event)"></single-upload>
				</el-form-item>
				<el-form-item label="商品轮播图" prop="slider">
					<span class="hint">上传商品默认主图，如多规格时将默认图片或分规格上传规格主图，支持jpg、if、png格式上传或从图片空间选中，建议使用尺寸
						800*800像素以上，大小不超过1M的正方形图片，上传后的图片将自动保存在图片空间的默认分类中</span>
					<slider-upload :file-list="fileList" upload-action="/api/upload/slider" remove-action="/api/upload" :headers="header"
						@sliderSuccess="loadSlider($event)">
					</slider-upload>
				</el-form-item>
				<div class="detial-title">商品详情描述</div>
				<el-form-item label="商品品牌" prop="brand">
					<el-input v-model="form.brand"></el-input>
				</el-form-item>
				<el-form-item label="商品描述" prop="detail">
					<div id="editor" style="z-index: 9; position: relative;"></div>
				</el-form-item>
				<div class="detial-title">商品物流信息</div>
				<el-form-item label="所在地">
					<el-col :span="6">
						<el-select v-model="address.province" placeholder="请选择省份!">
							<el-option v-for="item in province" :key="item.province_id" :label="item.name"
								:value="item.province_id">
							</el-option>
						</el-select>
					</el-col>
					<el-col :span="6">
						<el-select v-model="address.city" placeholder="请选择市区!">
							<el-option v-for="item in city" :key="item.city_id" :label="item.name"
								:value="item.city_id">
							</el-option>
						</el-select>
					</el-col>
					<el-col :span="6">
						<el-select v-model="address.county" placeholder="请选择县区!">
							<el-option v-for="item in county" :key="item.countye_id" :label="item.name"
								:value="item.county_id">
							</el-option>
						</el-select>
					</el-col>
					<el-col :span="6">
						<el-select v-model="address.town" placeholder="请选择街道!">
							<el-option v-for="item in town" :key="item.town_id" :label="item.name"
								:value="item.town_id">
							</el-option>
						</el-select>
					</el-col>
				</el-form-item>
				<el-form-item label="运费" prop="freight">
					<el-input v-model.number="form.freight" style="width: 200px;">
						<template slot="append">元</template>
					</el-input>
					<div class="hint">运费设为0，前台商品将显示免运费</div>
				</el-form-item>
				<el-form-item>
					<el-button size="medium" type="primary" @click="handleSave">保存</el-button>
				</el-form-item>
			</el-form>
		</el-card>
	</div>
</template>

<script>
	import { Goods, Address,Category } from "@/api/";
	import SingleUpload from "@/components/SingleUpload.vue"
	import SliderUpload from "@/components/SliderUpload.vue"
	import wangEditor from 'wangeditor';
	export default {
		components: {
			SingleUpload,
			SliderUpload,
		},
		props: ["id"],
		data() {
			return {
				editor: null,
				header: {
					Authorization: `Bearer ${sessionStorage.token}`,
				},
				form: {
					cate_1st: '',
					cate_2nd: '',
					cate_3rd: '',
					name: "",
					hotPoint: "",
					price: "",
					marketPrice: "",
					cost: "",
					discount: 100,
					inventory: "",
					articleNo: "",
					img_lg: "",
					img_md: "",
					brand: "",
					detail: "",
					freight: "",
					slider: "",
				},
				slider: [],
				fileList:[],
				address: {
					province: "",
					city: "",
					county: "",
					town: "",
				},
				province: [],
				city: [],
				county: [],
				town: [],
				options_1st: [],
				options_2nd: [],
				options_3rd: [],

				rules: {
					cate_1st: [{ type: 'number', required: true, message: '请选择一级分类', trigger: 'blur' }],
					cate_2nd: [{ type: 'number', required: true, message: '请选择二级分类', trigger: 'change' }],
					cate_3rd: [{ type: 'number', required: true, message: '请选择三级分类', trigger: 'change' }],
					name: [
						{ type: 'string', required: true, message: '请填写商品名称', trigger: 'blur' },
						{ min: 3, max: 200, message: '请填写 3 至 200 个字符', trigger: 'blur' },
					],
					hotPoint: [
						{ min: 0, max: 140, message: '请填写最多 140 个字符', trigger: 'blur' },
					],
					price: [
						{ required: true, message: '请填写商品价格', trigger: 'blur' },
						{ type: 'number', min: 0, max: 999999, message: "商品价格0-999999之间的数", trigger: 'blur' },
					],
					marketPrice: [
						{ required: true, message: '请填写市场价格', trigger: 'blur' },
						{ type: "number", min: 0, max: 999999, message: "市场价格0-999999之间的数", trigger: 'blur' },
					],
					cost: [
						{ required: true, message: '请填写成本价格', trigger: 'blur' },
						{ type: 'number', min: 0, max: 999999, message: "成本价格0-999999之间的数", trigger: 'blur' },
					],
					inventory: [
						{ required: true, message: '请填写库存', trigger: 'blur' },
						{ type: 'number', min: 0, max: 999999, message: "成本价格0-999999之间的数", trigger: 'blur' },
					],
					articleNo: [
						{ required: true, message: '请填写货号', trigger: 'blur' },
						{ pattern: /^[\u4e00-\u9fa5,.!_\/……a-zA-Z\d]{1,20}$/, message: "请填写正确货号", trigger: 'blur' },
					],
					img_lg: [
						{ required: true, message: '请上传主图', trigger: 'blur' },
					],
					slider: [
						{ required: true, message: '请上传轮播图', trigger: 'blur' },
					],
					brand: [
						{ required: true, message: '请填写商品品牌', trigger: 'blur' },
					],
					detail: [
						{ required: true, message: '请填写商品详情', trigger: 'blur' },
					],
					freight: [
						{ required: true, message: '请填写商品运费', trigger: 'blur' },
					]
				},
			}
		},
		async mounted() {
		 	let goodsDetail = await this.loadDetail();
			this.form = goodsDetail;
			//初始化富文本编辑器
			const editor = new wangEditor('#editor');
			// 配置 onchange 回调函数，将数据同步到 vue 中
			editor.config.onchange = (newHtml) => {
				this.form.detail = newHtml;
			};
			// 配置 server 接口地址
			editor.config.uploadImgServer = '/api/upload/editor';
			//照片格式限制条件
			editor.config.uploadImgAccept = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'];
			//上传图片 添加token
			editor.config.uploadImgHeaders = { Authorization: `Bearer ${sessionStorage.token}` };
			//自定义filename
			editor.config.uploadFileName = 'file';
			// 创建编辑器
			editor.create();
			//还原富文本编辑器
			editor.txt.html(goodsDetail.detail);
			//储存编辑器 放在vue里面
			this.editor = editor;
		},
		watch: {
			async "form.cate_1st"(value) {
				//一级菜单发生变化，获取二级分类
				this.options_2nd = await this.loadCategory(value);
				// 默认选中第一项
				if (this.options_2nd.length) {
					this.form.cate_2nd = this.options_2nd[0].id;
				} else {
					this.form.cate_2nd = "";
				}

			},
			async "form.cate_2nd"(value) {
				//判断有没有子分类
				if (value == 0) {
					this.form.cate_3rd = "";
					return
				}
				//二级菜单发生变化，获取三级分类
				this.options_3rd = await this.loadCategory(value);
				// 默认选中第一项
				if (this.options_3rd.length) {
					this.form.cate_3rd = this.options_3rd[0].id;
				} else {
					this.form.cate_3rd = "";
				}
			},
			// 获得市区
			async "address.province"(value) {
				this.city = await this.loadCity(value);
				//默认第一项
				if (this.city.length) {
					this.address.city = this.city[0].city_id;
				} else {
					this.address.city = "";
				}
			},
			//获取县区
			async "address.city"(value) {
				this.county = await this.loadCounty(value);
				//默认第一项
				if (this.county.length) {
					this.address.county = this.county[0].county_id;
				} else {
					this.address.county = "";
				}
			},
			//获得街道
			async "address.county"(value) {
				this.town = await this.loadTown(value);
				//默认第一项
				if (this.town.length) {
					this.address.town = this.town[0].town_id;
				} else {
					this.address.town = "";
				}
			},
		},
		async created() {
			//获取一级分类
			this.options_1st = await this.loadCategory(1);
			// 默认选中第一项
			this.form.cate_1st = this.options_1st[0].id;
			// 获取省份
			this.province = await this.loadProvince();
			// 默认选中第一项
			this.address.province = this.province[0].province_id;
			//获取商品详情
			
		},
		methods: {
			//商品详情
			async loadDetail(){
				let id = this.id;
				let {status,data} = await Goods.detail({id});
				if(status){
					let sliderList = data.slider.split(",");
					sliderList.forEach((item)=>{
						let obj={
							url:item,
						}
						this.fileList.push(obj);
					})
					return data;
				}
			},
			// 商品分类
			async loadCategory(pId) {
				let { status, data } = await Category.subcate({ pId });
				if (status) {
					return data;
				}
			},
			//获取省份
			async loadProvince() {
				let { status, data } = await Address.province();
				if (status) {
					return data;
				}
			},
			// 获取市区
			async loadCity(id) {
				let { status, data } = await Address.city({ id });
				if (status) {
					return data;
				}
			},
			//获取县区
			async loadCounty(id) {
				let { status, data } = await Address.county({ id });
				if (status) {
					return data;
				}
			},
			//获取街道
			async loadTown(id) {
				let { status, data } = await Address.town({ id });
				if (status) {
					return data;
				}
			},
			loadPhoto(res) {
				this.form.img_lg = res.lgImg;
				this.form.img_md = res.mdImg;
			},
			loadSlider(res) {
				this.slider.push(res.src);
			},
			handleSave(){
				this.$refs.form.validate(async (valid) => {
				    if (valid) {
				     let { status } = await Goods.edit({ ...this.form });
				     if (status) {
				     	this.$message.success("保存成功!");
						this.$router.replace('/Goods/list');
				     } else {
				     	this.$message.error("保存失败!");
				     }
				    }
				  });
				},
		},
	}
</script>

<style lang="less" scoped>
	.hint {
		font-size: 12px;
		color: #999;
	}

	.detial-title {
		background-color: #eee;
		padding: 10px;
		margin-bottom: 10px;
	}
</style>
