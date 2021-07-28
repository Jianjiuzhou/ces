import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
//导入element ui 配置文件
import './plugins/element'
//axios
import './plugins/axios'
Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
