<template>
	<div class="addEdit-block">
		<el-form
			class="add-update-preview"
			ref="ruleForm"
			:model="ruleForm"
			:rules="rules"
			label-width="180px"
		>
			<template >
				<el-form-item class="input" v-if="type!='info'" label="食物编号" prop="shiwubianhao" >
					<el-input v-model="ruleForm.shiwubianhao" placeholder="食物编号" readonly></el-input>
				</el-form-item>
				<el-form-item class="input" v-else-if="ruleForm.shiwubianhao" label="食物编号" prop="shiwubianhao" >
					<el-input v-model="ruleForm.shiwubianhao" placeholder="食物编号" readonly></el-input>
				</el-form-item>
				<el-form-item class="input" v-if="type!='info'"  label="食物名称" prop="shiwumingcheng" >
					<el-input v-model="ruleForm.shiwumingcheng" placeholder="食物名称" clearable  :readonly="ro.shiwumingcheng"></el-input>
				</el-form-item>
				<el-form-item v-else class="input" label="食物名称" prop="shiwumingcheng" >
					<el-input v-model="ruleForm.shiwumingcheng" placeholder="食物名称" readonly></el-input>
				</el-form-item>
				<el-form-item class="select" v-if="type!='info'"  label="食物分类" prop="shiwufenlei" >
					<el-select :disabled="ro.shiwufenlei" v-model="ruleForm.shiwufenlei" placeholder="请选择食物分类" >
						<el-option
							v-for="(item,index) in shiwufenleiOptions"
							v-bind:key="index"
							:label="item"
							:value="item">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item v-else class="input" label="食物分类" prop="shiwufenlei" >
					<el-input v-model="ruleForm.shiwufenlei"
						placeholder="食物分类" readonly></el-input>
				</el-form-item>
				<el-form-item class="select" v-if="type!='info'"  label="饮食类型" prop="yinshileixing" >
					<el-select :disabled="ro.yinshileixing" v-model="ruleForm.yinshileixing" placeholder="请选择饮食类型" >
						<el-option
							v-for="(item,index) in yinshileixingOptions"
							v-bind:key="index"
							:label="item"
							:value="item">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item v-else class="input" label="饮食类型" prop="yinshileixing" >
					<el-input v-model="ruleForm.yinshileixing"
						placeholder="饮食类型" readonly></el-input>
				</el-form-item>
				<el-form-item class="upload" v-if="type!='info' && !ro.shiwufengmian" label="食物封面" prop="shiwufengmian" >
					<file-upload
						tip="点击上传食物封面"
						action="file/upload"
						:limit="3"
						:multiple="true"
						:fileUrls="ruleForm.shiwufengmian?ruleForm.shiwufengmian:''"
						@change="shiwufengmianUploadChange"
					></file-upload>
				</el-form-item>
				<el-form-item class="upload" v-else-if="ruleForm.shiwufengmian" label="食物封面" prop="shiwufengmian" >
					<img v-if="ruleForm.shiwufengmian.substring(0,4)=='http'&&ruleForm.shiwufengmian.split(',w').length>1" class="upload-img" style="margin-right:20px;" v-bind:key="index" :src="ruleForm.shiwufengmian" width="100" height="100">
					<img v-else-if="ruleForm.shiwufengmian.substring(0,4)=='http'" class="upload-img" style="margin-right:20px;" v-bind:key="index" :src="ruleForm.shiwufengmian.split(',')[0]" width="100" height="100">
					<img v-else class="upload-img" style="margin-right:20px;" v-bind:key="index" v-for="(item,index) in ruleForm.shiwufengmian.split(',')" :src="$base.url+item" width="100" height="100">
				</el-form-item>
				<el-form-item class="input" v-if="type!='info'"  label="口味" prop="kouwei" >
					<el-input v-model="ruleForm.kouwei" placeholder="口味" clearable  :readonly="ro.kouwei"></el-input>
				</el-form-item>
				<el-form-item v-else class="input" label="口味" prop="kouwei" >
					<el-input v-model="ruleForm.kouwei" placeholder="口味" readonly></el-input>
				</el-form-item>
				<el-form-item class="input" v-if="type!='info'"  label="碳水化合物" prop="tanshuihuahewu" >
					<el-input-number v-model="ruleForm.tanshuihuahewu" placeholder="碳水化合物" :disabled="ro.tanshuihuahewu"></el-input-number>
				</el-form-item>
				<el-form-item v-else class="input" label="碳水化合物" prop="tanshuihuahewu" >
					<el-input v-model="ruleForm.tanshuihuahewu" placeholder="碳水化合物" readonly></el-input>
				</el-form-item>
				<el-form-item class="input" v-if="type!='info'"  label="热量" prop="reliang" >
					<el-input-number v-model="ruleForm.reliang" placeholder="热量" :disabled="ro.reliang"></el-input-number>
				</el-form-item>
				<el-form-item v-else class="input" label="热量" prop="reliang" >
					<el-input v-model="ruleForm.reliang" placeholder="热量" readonly></el-input>
				</el-form-item>
				<el-form-item class="input" v-if="type!='info'"  label="蛋白质" prop="danbaizhi" >
					<el-input-number v-model="ruleForm.danbaizhi" placeholder="蛋白质" :disabled="ro.danbaizhi"></el-input-number>
				</el-form-item>
				<el-form-item v-else class="input" label="蛋白质" prop="danbaizhi" >
					<el-input v-model="ruleForm.danbaizhi" placeholder="蛋白质" readonly></el-input>
				</el-form-item>
				<el-form-item class="input" v-if="type!='info'"  label="维生素" prop="weishengsu" >
					<el-input-number v-model="ruleForm.weishengsu" placeholder="维生素" :disabled="ro.weishengsu"></el-input-number>
				</el-form-item>
				<el-form-item v-else class="input" label="维生素" prop="weishengsu" >
					<el-input v-model="ruleForm.weishengsu" placeholder="维生素" readonly></el-input>
				</el-form-item>
				<el-form-item class="input" v-if="type!='info'"  label="营养成分" prop="yingyangchengfen" >
					<el-input v-model="ruleForm.yingyangchengfen" placeholder="营养成分" clearable  :readonly="ro.yingyangchengfen"></el-input>
				</el-form-item>
				<el-form-item v-else class="input" label="营养成分" prop="yingyangchengfen" >
					<el-input v-model="ruleForm.yingyangchengfen" placeholder="营养成分" readonly></el-input>
				</el-form-item>
				<el-form-item class="upload" v-if="type!='info'&& !ro.pengrenshipin" label="烹饪视频" prop="pengrenshipin" >
					<file-upload
						tip="点击上传烹饪视频"
						action="file/upload"
						:limit="1"
						:type="2"
						:multiple="true"
						:fileUrls="ruleForm.pengrenshipin?ruleForm.pengrenshipin:''"
						@change="pengrenshipinUploadChange"
					></file-upload>
				</el-form-item> 
				<el-form-item v-else-if="ruleForm.pengrenshipin" label="烹饪视频" prop="pengrenshipin" >
					<el-button class="viewBtn" type="text" size="small" @click="download($base.url+ruleForm.pengrenshipin)">
						<span class="icon iconfont icon-chakan14"></span>
						预览
					</el-button>
				</el-form-item>
				<el-form-item v-else-if="!ruleForm.pengrenshipin" label="烹饪视频" prop="pengrenshipin" >
					<el-button class="unBtn" type="text" size="small">
						<span class="icon iconfont icon-xihuan"></span>
						暂无
					</el-button>
				</el-form-item>
			</template>
			<el-form-item class="textarea" v-if="type!='info'" label="营养详情" prop="yingyangxiangqing" >
				<el-input
					style="min-width: 200px; max-width: 600px;"
					type="textarea"
					:rows="8"
					placeholder="营养详情"
					v-model="ruleForm.yingyangxiangqing" >
				</el-input>
			</el-form-item>
			<el-form-item v-else-if="ruleForm.yingyangxiangqing" label="营养详情" prop="yingyangxiangqing" >
				<span class="text">{{ruleForm.yingyangxiangqing}}</span>
			</el-form-item>
			<el-form-item class="btn">
				<el-button class="btn3"  v-if="type!='info'" type="success" @click="onSubmit">
					<span class="icon iconfont icon-xihuan"></span>
					提交
				</el-button>
				<el-button class="btn4" v-if="type!='info'" type="success" @click="back()">
					<span class="icon iconfont icon-xihuan"></span>
					取消
				</el-button>
				<el-button class="btn5" v-if="type=='info'" type="success" @click="back()">
					<span class="icon iconfont icon-xihuan"></span>
					返回
				</el-button>
			</el-form-item>
		</el-form>
    

	</div>
</template>
<script>
	import { 
		isNumber,
		isIntNumer,
	} from "@/utils/validate";
	export default {
		data() {
			var validateNumber = (rule, value, callback) => {
				if(!value){
					callback();
				} else if (!isNumber(value)) {
					callback(new Error("请输入数字"));
				} else {
					callback();
				}
			};
			var validateIntNumber = (rule, value, callback) => {
				if(!value){
					callback();
				} else if (!isIntNumer(value)) {
					callback(new Error("请输入整数"));
				} else {
					callback();
				}
			};
			return {
				id: '',
				type: '',
			
			
				ro:{
					shiwubianhao : false,
					shiwumingcheng : false,
					shiwufenlei : false,
					yinshileixing : false,
					shiwufengmian : false,
					kouwei : false,
					tanshuihuahewu : false,
					reliang : false,
					danbaizhi : false,
					weishengsu : false,
					yingyangchengfen : false,
					pengrenshipin : false,
					yingyangxiangqing : false,
					clicktime : false,
					clicknum : false,
					discussnum : false,
					storeupnum : false,
				},
			
				ruleForm: {
					shiwubianhao: this.getUUID(),
					shiwumingcheng: '',
					shiwufenlei: '',
					yinshileixing: '',
					shiwufengmian: '',
					kouwei: '',
					tanshuihuahewu: '',
					reliang: '',
					danbaizhi: '',
					weishengsu: '',
					yingyangchengfen: '',
					pengrenshipin: '',
					yingyangxiangqing: '',
					clicktime: '',
				},
				shiwufenleiOptions: [],
				yinshileixingOptions: [],

				rules: {
					shiwubianhao: [
					],
					shiwumingcheng: [
					],
					shiwufenlei: [
					],
					yinshileixing: [
					],
					shiwufengmian: [
					],
					kouwei: [
					],
					tanshuihuahewu: [
						{ validator: validateNumber, trigger: 'blur' },
					],
					reliang: [
						{ validator: validateNumber, trigger: 'blur' },
					],
					danbaizhi: [
						{ validator: validateNumber, trigger: 'blur' },
					],
					weishengsu: [
						{ validator: validateNumber, trigger: 'blur' },
					],
					yingyangchengfen: [
					],
					pengrenshipin: [
					],
					yingyangxiangqing: [
					],
					clicktime: [
					],
					clicknum: [
						{ validator: validateIntNumber, trigger: 'blur' },
					],
					discussnum: [
						{ validator: validateIntNumber, trigger: 'blur' },
					],
					storeupnum: [
						{ validator: validateIntNumber, trigger: 'blur' },
					],
				},
			};
		},
		props: ["parent"],
		computed: {



		},
		components: {
		},
		created() {
		},
		methods: {
			// 下载
			download(file){
				window.open(`${file}`)
			},
			// 初始化
			init(id,type) {
				if (id) {
					this.id = id;
					this.type = type;
				}
				if(this.type=='info'||this.type=='else'||this.type=='msg'){
					this.info(id);
				}else if(this.type=='logistics'){
					for(let x in this.ro) {
						this.ro[x] = true
					}
					this.logistics=false;
					this.info(id);
				}else if(this.type=='cross'){
					var obj = this.$storage.getObj('crossObj');
					for (var o in obj){
						if(o=='shiwubianhao'){
							this.ruleForm.shiwubianhao = obj[o];
							this.ro.shiwubianhao = true;
							continue;
						}
						if(o=='shiwumingcheng'){
							this.ruleForm.shiwumingcheng = obj[o];
							this.ro.shiwumingcheng = true;
							continue;
						}
						if(o=='shiwufenlei'){
							this.ruleForm.shiwufenlei = obj[o];
							this.ro.shiwufenlei = true;
							continue;
						}
						if(o=='yinshileixing'){
							this.ruleForm.yinshileixing = obj[o];
							this.ro.yinshileixing = true;
							continue;
						}
						if(o=='shiwufengmian'){
							this.ruleForm.shiwufengmian = obj[o];
							this.ro.shiwufengmian = true;
							continue;
						}
						if(o=='kouwei'){
							this.ruleForm.kouwei = obj[o];
							this.ro.kouwei = true;
							continue;
						}
						if(o=='tanshuihuahewu'){
							this.ruleForm.tanshuihuahewu = obj[o];
							this.ro.tanshuihuahewu = true;
							continue;
						}
						if(o=='reliang'){
							this.ruleForm.reliang = obj[o];
							this.ro.reliang = true;
							continue;
						}
						if(o=='danbaizhi'){
							this.ruleForm.danbaizhi = obj[o];
							this.ro.danbaizhi = true;
							continue;
						}
						if(o=='weishengsu'){
							this.ruleForm.weishengsu = obj[o];
							this.ro.weishengsu = true;
							continue;
						}
						if(o=='yingyangchengfen'){
							this.ruleForm.yingyangchengfen = obj[o];
							this.ro.yingyangchengfen = true;
							continue;
						}
						if(o=='pengrenshipin'){
							this.ruleForm.pengrenshipin = obj[o];
							this.ro.pengrenshipin = true;
							continue;
						}
						if(o=='yingyangxiangqing'){
							this.ruleForm.yingyangxiangqing = obj[o];
							this.ro.yingyangxiangqing = true;
							continue;
						}
						if(o=='clicktime'){
							this.ruleForm.clicktime = obj[o];
							this.ro.clicktime = true;
							continue;
						}
						if(o=='clicknum'){
							this.ruleForm.clicknum = obj[o];
							this.ro.clicknum = true;
							continue;
						}
						if(o=='discussnum'){
							this.ruleForm.discussnum = obj[o];
							this.ro.discussnum = true;
							continue;
						}
						if(o=='storeupnum'){
							this.ruleForm.storeupnum = obj[o];
							this.ro.storeupnum = true;
							continue;
						}
					}
				}
				// 获取用户信息
				this.$http({
					url: `${this.$storage.get('sessionTable')}/session`,
					method: "get"
				}).then(({ data }) => {
					if (data && data.code === 0) {
						var json = data.data;
					} else {
						this.$message.error(data.msg);
					}
				});
				this.$http({
					url: `option/shiwufenlei/shiwufenlei`,
					method: "get"
				}).then(({ data }) => {
					if (data && data.code === 0) {
						this.shiwufenleiOptions = data.data;
					} else {
						this.$message.error(data.msg);
					}
				});
				this.yinshileixingOptions = "早餐,午餐,晚餐,点心".split(',')
			
			},
			// 多级联动参数

			info(id) {
				this.$http({
					url: `shiwuxinxi/info/${id}`,
					method: "get"
				}).then(({ data }) => {
					if (data && data.code === 0) {
						this.ruleForm = data.data;
						//解决前台上传图片后台不显示的问题
						let reg=new RegExp('../../../upload','g')//g代表全部
					} else {
						this.$message.error(data.msg);
					}
				});
			},

			// 提交
			async onSubmit() {
					if(this.ruleForm.shiwubianhao) {
						this.ruleForm.shiwubianhao = String(this.ruleForm.shiwubianhao)
					}
					if(this.ruleForm.shiwufengmian!=null) {
						this.ruleForm.shiwufengmian = this.ruleForm.shiwufengmian.replace(new RegExp(this.$base.url,"g"),"");
					}
					if(this.ruleForm.pengrenshipin!=null) {
						this.ruleForm.pengrenshipin = this.ruleForm.pengrenshipin.replace(new RegExp(this.$base.url,"g"),"");
					}
					var objcross = this.$storage.getObj('crossObj');
					await this.$refs["ruleForm"].validate(async valid => {
						if (valid) {
							if(this.type=='cross'){
								var statusColumnName = this.$storage.get('statusColumnName');
								var statusColumnValue = this.$storage.get('statusColumnValue');
								if(statusColumnName!='') {
									var obj = this.$storage.getObj('crossObj');
									if(statusColumnName && !statusColumnName.startsWith("[")) {
										for (var o in obj){
											if(o==statusColumnName){
												obj[o] = statusColumnValue;
											}
										}
										var table = this.$storage.get('crossTable');
										await this.$http({
											url: `${table}/update`,
											method: "post",
											data: obj
										}).then(({ data }) => {});
									}
								}
							}
							
							await this.$http({
								url: `shiwuxinxi/${!this.ruleForm.id ? "save" : "update"}`,
								method: "post",
								data: this.ruleForm
							}).then(async ({ data }) => {
								if (data && data.code === 0) {
									this.$message({
										message: "操作成功",
										type: "success",
										duration: 1500,
										onClose: () => {
											this.parent.showFlag = true;
											this.parent.addOrUpdateFlag = false;
											this.parent.shiwuxinxiCrossAddOrUpdateFlag = false;
											this.parent.search();
											this.parent.contentStyleChange();
										}
									});
								} else {
									this.$message.error(data.msg);
								}
							});
						}
					});
			},
			// 获取uuid
			getUUID () {
				return new Date().getTime();
			},
			// 返回
			back() {
				this.parent.showFlag = true;
				this.parent.addOrUpdateFlag = false;
				this.parent.shiwuxinxiCrossAddOrUpdateFlag = false;
				this.parent.contentStyleChange();
			},
			shiwufengmianUploadChange(fileUrls) {
				this.ruleForm.shiwufengmian = fileUrls;
			},
			pengrenshipinUploadChange(fileUrls) {
				this.ruleForm.pengrenshipin = fileUrls;
			},
		}
	};
</script>
<style lang="scss" scoped>
	.addEdit-block {
		padding: 30px;
		box-shadow: 0 4px 8px #1C5717;
		margin: 20px 0 20px 40px;
		background: #fff;
		width: calc(100% - 60px);
	}
	.add-update-preview {
		padding: 0 30% 0 15%;
		border-color: #eee;
		border-width: 0px 0 0;
		border-style: solid;
	}
	.amap-wrapper {
		width: 100%;
		height: 500px;
	}
	
	.search-box {
		position: absolute;
	}
	
	.el-date-editor.el-input {
		width: auto;
	}
	.add-update-preview /deep/ .el-form-item {
		border: 0px solid #eee;
		padding: 0;
		margin: 0 0 26px 0;
		display: inline-block;
		width: 100%;
	}
	.add-update-preview .el-form-item /deep/ .el-form-item__label {
		padding: 0 10px 0 0;
		color: #9E9E9E;
		font-weight: 600;
		width: 180px;
		font-size: 16px;
		line-height: 40px;
		text-align: right;
	}
	
	.add-update-preview .el-form-item /deep/ .el-form-item__content {
		margin-left: 180px;
	}
	.add-update-preview .el-form-item span.text {
		padding: 0 10px;
		color: #333;
		background: none;
		font-weight: 500;
		display: inline-block;
		font-size: 16px;
		line-height: 40px;
		min-width: 50%;
	}
	
	.add-update-preview .el-input {
		width: 100%;
	}
	.add-update-preview .el-input /deep/ .el-input__inner {
		border: 1px solid #E8E8E8;
		border-radius: 0px;
		padding: 0 12px;
		color: #000;
		width: 100%;
		font-size: 16px;
		min-width: 50%;
		height: 40px;
	}
	.add-update-preview .el-input /deep/ .el-input__inner[readonly="readonly"] {
		border: 1px solid #E8E8E8;
		cursor: not-allowed;
		border-radius: 0px;
		padding: 0 12px;
		color: #000;
		background: #ccc;
		width: 100%;
		font-size: 16px;
		height: 40px;
	}
	.add-update-preview .el-input-number {
		text-align: left;
		width: 100%;
	}
	.add-update-preview .el-input-number /deep/ .el-input__inner {
		text-align: left;
		border: 1px solid #E8E8E8;
		border-radius: 0px;
		padding: 0 12px;
		color: #000;
		width: 100%;
		font-size: 16px;
		min-width: 50%;
		height: 40px;
	}
	.add-update-preview .el-input-number /deep/ .is-disabled .el-input__inner {
		text-align: left;
		border: 1px solid #E8E8E8;
		cursor: not-allowed;
		border-radius: 0px;
		padding: 0 12px;
		color: #000;
		background: #ccc;
		width: 100%;
		font-size: 16px;
		height: 40px;
	}
	.add-update-preview .el-input-number /deep/ .el-input-number__decrease {
		display: none;
	}
	.add-update-preview .el-input-number /deep/ .el-input-number__increase {
		display: none;
	}
	.add-update-preview .el-select {
		width: 100%;
	}
	.add-update-preview .el-select /deep/ .el-input__inner {
		border: 1px solid #E8E8E8;
		border-radius: 0px;
		padding: 0 10px;
		color: #000;
		width: 100%;
		font-size: 16px;
		height: 40px;
	}
	.add-update-preview .el-select /deep/ .is-disabled .el-input__inner {
		border: 1px solid #E8E8E8;
		cursor: not-allowed;
		border-radius: 0;
		padding: 0 10px;
		color: #000;
		background: #ccc;
		width: 100%;
		font-size: 16px;
		height: 40px;
	}
	.add-update-preview .el-date-editor {
		width: 100%;
	}
	.add-update-preview .el-date-editor /deep/ .el-input__inner {
		border: 1px solid #E8E8E8;
		border-radius: 0px;
		padding: 0 10px 0 30px;
		color: #000;
		background: #fff;
		width: 100%;
		font-size: 16px;
		height: 40px;
	}
	.add-update-preview .el-date-editor /deep/ .el-input__inner[readonly="readonly"] {
		border: 1px solid #E8E8E8;
		cursor: not-allowed;
		border-radius: 0px;
		padding: 0 10px 0 30px;
		color: #000;
		background: #ccc;
		width: 100%;
		font-size: 16px;
		height: 40px;
	}
	.add-update-preview .viewBtn {
		border: 0px solid #ccc;
		cursor: pointer;
		border-radius: 0px;
		padding: 0 25px;
		margin: 0 20px 0 0;
		color: #fff;
		background: #53DEBB;
		width: auto;
		font-size: 15px;
		line-height: 34px;
		height: 34px;
		.iconfont {
			margin: 0 2px;
			color: #666;
			display: none;
			font-size: 16px;
			height: 34px;
		}
	}
	.add-update-preview .viewBtn:hover {
		opacity: 0.8;
	}
	.add-update-preview .downBtn {
		border: 0px solid #ccc;
		cursor: pointer;
		border-radius: 0px;
		padding: 0 25px;
		margin: 0 20px 0 0;
		color: #fff;
		background: #1C5717;
		width: auto;
		font-size: 15px;
		line-height: 34px;
		height: 34px;
		.iconfont {
			margin: 0 2px;
			color: #666;
			display: none;
			font-size: 16px;
			height: 34px;
		}
	}
	.add-update-preview .downBtn:hover {
		opacity: 0.8;
	}
	.add-update-preview .unBtn {
		border: 0px solid #ccc;
		cursor: not-allowed;
		border-radius: 0px;
		padding: 0 25px;
		margin: 0 20px 0 0;
		color: #fff;
		background: #8EC17D;
		width: auto;
		font-size: 15px;
		line-height: 34px;
		height: 34px;
		.iconfont {
			margin: 0 2px;
			color: #fff;
			display: none;
			font-size: 14px;
			height: 34px;
		}
	}
	.add-update-preview .unBtn:hover {
		opacity: 1;
	}
	.add-update-preview /deep/ .el-upload--picture-card {
		background: transparent;
		border: 0;
		border-radius: 0;
		width: auto;
		height: auto;
		line-height: initial;
		vertical-align: middle;
	}
	
	.add-update-preview /deep/ .upload .upload-img {
		border: 1px solid #E8E8E8;
		cursor: pointer;
		border-radius: 0px;
		color: #999;
		background: #fff;
		width: 90px;
		font-size: 24px;
		line-height: 60px;
		text-align: center;
		height: 60px;
	}
	
	.add-update-preview /deep/ .el-upload-list .el-upload-list__item {
		border: 1px solid #E8E8E8;
		cursor: pointer;
		border-radius: 0px;
		color: #999;
		background: #fff;
		width: 90px;
		font-size: 24px;
		line-height: 60px;
		text-align: center;
		height: 60px;
	}
	
	.add-update-preview /deep/ .el-upload .el-icon-plus {
		border: 1px solid #E8E8E8;
		cursor: pointer;
		border-radius: 0px;
		color: #999;
		background: #fff;
		width: 90px;
		font-size: 24px;
		line-height: 60px;
		text-align: center;
		height: 60px;
	}
	.add-update-preview /deep/ .el-upload__tip {
		color: #999;
		font-size: 15px;
	}
	
	.add-update-preview .el-textarea /deep/ .el-textarea__inner {
		border: 1px solid #E8E8E8;
		border-radius: 0px;
		padding: 12px;
		color: #000;
		background: #fff;
		width: 100%;
		font-size: 14px;
		height: 120px;
	}
	.add-update-preview .el-textarea /deep/ .el-textarea__inner[readonly="readonly"] {
				border: 0;
				cursor: not-allowed;
				border-radius: 0px;
				padding: 12px;
				color: #000;
				background: #ccc;
				width: 100%;
				font-size: 14px;
				height: 120px;
			}
	.add-update-preview .el-form-item.btn {
		padding: 0;
		margin: 20px 0 0;
		.btn1 {
			border: 0px solid #ccc;
			cursor: pointer;
			border-radius: 0;
			padding: 0 10px;
			margin: 0 10px 0 0;
			color: #fff;
			background: #1C5717;
			width: auto;
			font-size: 16px;
			min-width: 110px;
			height: 40px;
			.iconfont {
				margin: 0 2px;
				color: #fff;
				display: none;
				font-size: 14px;
				height: 40px;
			}
		}
		.btn1:hover {
			opacity: 0.8;
		}
		.btn2 {
			border: 0px solid #ccc;
			cursor: pointer;
			border-radius: 0;
			padding: 0 10px;
			margin: 0 10px 0 0;
			color: #fff;
			background: #FCBB78;
			width: auto;
			font-size: 16px;
			min-width: 110px;
			height: 40px;
			.iconfont {
				margin: 0 2px;
				color: #fff;
				display: none;
				font-size: 14px;
				height: 34px;
			}
		}
		.btn2:hover {
			opacity: 0.8;
		}
		.btn3 {
			border: 0px solid #ccc;
			cursor: pointer;
			border-radius: 0;
			padding: 0 10px;
			margin: 0 10px 0 0;
			color: #fff;
			background: #969C2D;
			width: auto;
			font-size: 16px;
			min-width: 110px;
			height: 40px;
			.iconfont {
				margin: 0 2px;
				color: #fff;
				display: none;
				font-size: 14px;
				height: 40px;
			}
		}
		.btn3:hover {
			opacity: 0.8;
		}
		.btn4 {
			border: 0px solid #ccc;
			cursor: pointer;
			border-radius: 0;
			padding: 0 10px;
			margin: 0 10px 0 0;
			color: #fff;
			background: #8EC17D;
			width: auto;
			font-size: 16px;
			min-width: 110px;
			height: 40px;
			.iconfont {
				margin: 0 2px;
				color: #fff;
				display: none;
				font-size: 14px;
				height: 40px;
			}
		}
		.btn4:hover {
			opacity: 0.8;
		}
		.btn5 {
			border: 0px solid #ccc;
			cursor: pointer;
			border-radius: 0;
			padding: 0 10px;
			margin: 0 10px 0 0;
			color: #fff;
			background: #53DEBB;
			width: auto;
			font-size: 16px;
			min-width: 110px;
			height: 40px;
			.iconfont {
				margin: 0 2px;
				color: #fff;
				display: none;
				font-size: 14px;
				height: 40px;
			}
		}
		.btn5:hover {
			opacity: 0.8;
		}
	}
</style>
