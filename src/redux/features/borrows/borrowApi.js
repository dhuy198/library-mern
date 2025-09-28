import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const borrowApi = createApi({
  reducerPath: 'borrowApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/api/borrows',
  }),
  tagTypes: ['Borrow'],
  endpoints: (builder) => ({
    // Lấy danh sách đơn mượn
    getBorrows: builder.query({
      query: (params = {}) => {
        const searchParams = new URLSearchParams();
        if (params.user) searchParams.append('user', params.user);
        if (params.status) searchParams.append('status', params.status);
        return {
          url: `?${searchParams.toString()}`,
        };
      },
      providesTags: ['Borrow'],
    }),

    // Lấy đơn mượn theo ID
    getBorrow: builder.query({
      query: (id) => `/${id}`,
      providesTags: ['Borrow'],
    }),

    // Tạo đơn mượn mới
    createBorrow: builder.mutation({
      query: (borrowData) => ({
        url: '/',
        method: 'POST',
        body: borrowData,
      }),
      invalidatesTags: ['Borrow'],
    }),

    // Trả sách
    returnBook: builder.mutation({
      query: (id) => ({
        url: `/${id}/return`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Borrow'],
    }),

    // Cập nhật đơn mượn
    updateBorrow: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: updates,
      }),
      invalidatesTags: ['Borrow'],
    }),

    // Xóa đơn mượn
    deleteBorrow: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Borrow'],
    }),
  }),
});

export const {
  useGetBorrowsQuery,
  useGetBorrowQuery,
  useCreateBorrowMutation,
  useReturnBookMutation,
  useUpdateBorrowMutation,
  useDeleteBorrowMutation,
} = borrowApi;
