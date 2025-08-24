const mutations = {
    // phường thức khi người dùng tác động làm thay đổi 
    INCREMENT_COUNT(state) {
        state.count += 1
    },
    INCREMENT_COUNTID(state, num) {
        state.count += num
    }
}
// mua, xoa, tang, gio hang
export default mutations