


/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "../../api/baseApi";

const cashboxApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        addOpeningBal: builder.mutation({
            query: (data) => ({
                url: `/cashbox`,
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Cashbox"],
        }),


        getOpeningBal: builder.query({
            query: ({ date }) => {
                const params = new URLSearchParams()
                if (date) {
                    params.append('date', date);
                }
                return {
                    url: `/cashbox/openingBal`,
                    method: "GET",
                    params
                }
            },
            providesTags: ["Cashbox"],
        }),
        getCashIn: builder.query({
            query: ({ startDate, endDate }) => {
                const params = new URLSearchParams();
                if (startDate) {
                    params.append('startDate', startDate);
                }
                if (endDate) {
                    params.append('endDate', endDate);
                }
                return {
                    url: `/cashbox/cashIn`,
                    method: "GET",
                    params
                }
            },
            providesTags: ["CashIn"],
        }),

        getCashOut: builder.query({
            query: ({ startDate, endDate }) => {
                const params = new URLSearchParams();
                if (startDate) {
                    params.append('startDate', startDate);
                }
                if (endDate) {
                    params.append('endDate', endDate);
                }

                return {
                    url: `/cashbox/cashOut`,
                    method: "GET",
                    params
                }
            },
            providesTags: ["CashOut"],
        }),

        getClosingBalance: builder.query({
            query: () => ({
                url: `/cashbox/closing`,
                method: "GET",
            }),
        }),

        getCurrentBusinessState: builder.query({
            query: () => ({
                url: `/cashbox/businessState`,
                method: "GET",
            }),
        }),



    }),
});

export const { useAddOpeningBalMutation, useGetOpeningBalQuery, useGetCashInQuery, useGetCashOutQuery, useGetClosingBalanceQuery, useGetCurrentBusinessStateQuery } = cashboxApi