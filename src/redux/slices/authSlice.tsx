import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type UserType = "admin" | "customer";

export interface UserState {
  userType: UserType;
}

const initialState: UserState = {
  userType: "admin",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserType: (state, action: PayloadAction<UserType>) => {
      state.userType = action.payload;
    },
    adminButton: (state) => {
      state.userType =  "admin" 
    },
    customerButton: (state) => {
      state.userType =  "customer" 
    },
  },
});

export const { setUserType, adminButton, customerButton} = userSlice.actions;
export default userSlice.reducer;