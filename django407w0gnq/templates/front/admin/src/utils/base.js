const base = {
    get() {
        return {
            url : "http://localhost:8080/django407w0gnq/",
            name: "django407w0gnq",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/front/dist/index.html'
        };
    },
    getProjectName(){
        return {
            projectName: "控糖食物推荐系统"
        } 
    }
}
export default base
