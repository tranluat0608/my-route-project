// thục hiện tính toán, filter lọc mad khồn chỉnh sửa dữ liệu
const getters={
    // pt thức ko có tham số
    doneTodo(state){
        return state.events.filter(a=>a.todo)
    },
    // pt có tham số
    doneTodoId:(state)=>(id)=>{
        return state.events.find(a=>a.id==id)
    },
    // sử dụng pt thức có sẵn trong getter
    doneTodoCount:(state, getters)=>{
        return getters.doneTodo.length
    }
}
export default getters

// getters tinhtong, timkirm, so thutu
