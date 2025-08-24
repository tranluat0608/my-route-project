// giống với mustation những ko làm việc trực tiếp với state mà là mustation
//thong qua lenh commit
//thuong dung trong api
const actions = {
    increment(context) {
        context.commit('INCREMENT_COUNT')
    }
}
export default actions

// action các phương thức để kích hoạt mustation và xử lý code không đồng bộ
