import { createSlice } from '@reduxjs/toolkit'
import type { DropDownI } from '../type/app.type'
import { getAllDropDownListThunk } from './app.thunk'




const initialState: DropDownI = {
    dropdownList: null,
}

const appSlice = createSlice({
    name: 'masterLocation',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder

            .addCase(getAllDropDownListThunk.fulfilled, (state, action) => {
                state.dropdownList = action.payload?.data
            })


    },
})

export default appSlice.reducer
