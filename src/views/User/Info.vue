<template>
  <el-card class="box-card">
    <div slot="header">
      <span>账户信息</span>
    </div>
    <div class="form-box">
      <el-form
        label-position="left"
        ref="form"
        :rules="rules"
        :model="form"
        label-width="100px"
      >
        <el-form-item label="账户" disabled>
          <el-input disabled v-model="form.username"></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="fullname">
          <el-input v-model="form.fullname"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-radio v-model="form.sex" label="男">男</el-radio>
          <el-radio v-model="form.sex" label="女">女</el-radio>
        </el-form-item>
        <el-form-item label="手机" prop="tel">
          <el-input v-model="form.tel"></el-input>
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <single-upload
            default-image="http://localhost:3003/images/avatar/default.jpg"
            :src.sync="form.avatar"
            upload-action="/api/upload/common"
            remove-action="/api/upload"
            :headers="header"
            :data="{ type: 'avatar' }"
          ></single-upload>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleEdit">修改</el-button>
        </el-form-item>
      </el-form>
    </div>
  </el-card>
</template>

<script>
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
      form: {
        avatar: "",
      },
      roleOptions: [],
      rules: {
        username: [
          { required: true, message: "请输入用户名！", trigger: "blur" },
          {
            min: 3,
            max: 16,
            message: "长度在 3 到 16 个字符",
            trigger: "blur",
          },
        ],
        fullname: [
          { required: true, message: "请输入姓名！", trigger: "blur" },
          {
            min: 3,
            max: 16,
            message: "长度在 3 到 16 个字符",
            trigger: "blur",
          },
        ],
        tel: [
          { required: true, message: "请输入手机号！", trigger: "blur" },
          {
            pattern:
              /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/,
            message: "手机号输入错误！",
            trigger: "blur",
          },
        ],
        sex: [{ required: true, message: "请选择性别！", trigger: "blur" }],
        email: [
          { required: true, message: "请输入邮箱！", trigger: "blur" },
          {
            pattern:
              /^([a-zA-Z0-9])+(([a-zA-Z0-9])|([._-][a-zA-Z0-9])*)+@([a-zA-Z0-9-])+((\.[a-zA-Z0-9-]{2,3}){1,2})$/,
            message: "邮箱输入错误！",
            trigger: "blur",
          },
        ],
        avatar: [{ required: true, message: "请添加头像！", trigger: "blur" }],
      },
    };
  },
  created() {
    this.form = { ...this.$store.state.account.info };
  },
      beforeRouteLeave(to, from, next) {
      	// 导航离开该组件的对应路由时调用
      	// 可以访问组件实例 `this`
      	this.$refs.form.validate((valid) => {
      		if (valid) {
      			next();
      		} else {
      			next(false);
      			this.$message.error("管理员信息尚未保存，请保存修改！");
      		}
      	});
      },
  methods: {
    handleEdit() {
      this.$refs.form.validate(async (valid) => {
        if (valid) {
          let { status, msg } = await this.$store.dispatch("account/updateInfo", { ...this.form });
          if (status) {
            this.$message.success(msg);
          } else {
            this.$message.error(msg);
          }
        }
      });
    },

    },
};
</script>

<style lang="less">
.form-box {
  width: 1100px;
  margin: 0 auto;
}
</style>
