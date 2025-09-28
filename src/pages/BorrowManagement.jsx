import { useState } from 'react';
import { 
  useGetBorrowsQuery, 
  useReturnBookMutation, 
  useUpdateBorrowMutation,
  useDeleteBorrowMutation 
} from '../redux/features/borrows/borrowApi';

const BorrowManagement = () => {
  const [filter, setFilter] = useState({ status: '' });
  const [editingBorrow, setEditingBorrow] = useState(null);
  const [showEditForm, setShowEditForm] = useState(false);

  const { data: borrows = [], isLoading } = useGetBorrowsQuery(filter);
  const [returnBook] = useReturnBookMutation();
  const [updateBorrow] = useUpdateBorrowMutation();
  const [deleteBorrow] = useDeleteBorrowMutation();

  const handleReturnBook = async (borrowId) => {
    if (window.confirm('Bạn có chắc chắn muốn đánh dấu sách đã trả?')) {
      try {
        await returnBook(borrowId).unwrap();
        alert('Đã cập nhật trạng thái trả sách thành công!');
      } catch (error) {
        alert(error.data?.message || 'Có lỗi xảy ra');
      }
    }
  };

  const handleDeleteBorrow = async (borrowId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa đơn mượn này?')) {
      try {
        await deleteBorrow(borrowId).unwrap();
        alert('Xóa đơn mượn thành công!');
      } catch (error) {
        alert(error.data?.message || 'Có lỗi xảy ra');
      }
    }
  };

  const handleEditBorrow = (borrow) => {
    setEditingBorrow(borrow);
    setShowEditForm(true);
  };

  const handleUpdateBorrow = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updates = {
      returnDate: formData.get('returnDate'),
      notes: formData.get('notes')
    };

    try {
      await updateBorrow({ id: editingBorrow._id, ...updates }).unwrap();
      alert('Cập nhật đơn mượn thành công!');
      setShowEditForm(false);
      setEditingBorrow(null);
    } catch (error) {
      alert(error.data?.message || 'Có lỗi xảy ra');
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      borrowed: { color: 'bg-blue-100 text-blue-800', text: 'Đang mượn' },
      returned: { color: 'bg-green-100 text-green-800', text: 'Đã trả' },
      overdue: { color: 'bg-red-100 text-red-800', text: 'Quá hạn' }
    };
    const config = statusConfig[status] || { color: 'bg-gray-100 text-gray-800', text: status };
    
    return (
      <span className={`px-2 py-1 text-xs rounded-full ${config.color}`}>
        {config.text}
      </span>
    );
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('vi-VN');
  };

  const isOverdue = (returnDate) => {
    return new Date() > new Date(returnDate);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Quản Lý Mượn Sách</h1>

      {/* Filter */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Lọc theo trạng thái:</label>
          <select
            value={filter.status}
            onChange={(e) => setFilter({ ...filter, status: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Tất cả</option>
            <option value="borrowed">Đang mượn</option>
            <option value="returned">Đã trả</option>
            <option value="overdue">Quá hạn</option>
          </select>
        </div>
      </div>

      {/* Edit Form Modal */}
      {showEditForm && editingBorrow && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Chỉnh sửa đơn mượn</h3>
            <form onSubmit={handleUpdateBorrow}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ngày hẹn trả
                </label>
                <input
                  name="returnDate"
                  type="date"
                  defaultValue={formatDate(editingBorrow.returnDate)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ghi chú
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  defaultValue={editingBorrow.notes || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
                >
                  Cập nhật
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditForm(false);
                    setEditingBorrow(null);
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
                >
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Borrow List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Đang tải dữ liệu...</p>
          </div>
        ) : borrows.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">Không có đơn mượn nào</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Người mượn
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sách
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ngày mượn
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hạn trả
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trạng thái
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {borrows.map((borrow) => (
                  <tr key={borrow._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {borrow.user}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{borrow.book?.title}</div>
                      <div className="text-sm text-gray-500">{borrow.book?.category}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(borrow.borrowDate)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm ${
                        borrow.status === 'borrowed' && isOverdue(borrow.returnDate)
                          ? 'text-red-600 font-medium'
                          : 'text-gray-900'
                      }`}>
                        {formatDate(borrow.returnDate)}
                      </div>
                      {borrow.actualReturnDate && (
                        <div className="text-xs text-gray-500">
                          Trả: {formatDate(borrow.actualReturnDate)}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(borrow.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        {borrow.status === 'borrowed' && (
                          <button
                            onClick={() => handleReturnBook(borrow._id)}
                            className="text-green-600 hover:text-green-900"
                          >
                            Trả sách
                          </button>
                        )}
                        <button
                          onClick={() => handleEditBorrow(borrow)}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDeleteBorrow(borrow._id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Summary */}
      {borrows.length > 0 && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-sm text-blue-600 font-medium">Đang mượn</div>
            <div className="text-2xl font-bold text-blue-900">
              {borrows.filter(b => b.status === 'borrowed').length}
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-sm text-green-600 font-medium">Đã trả</div>
            <div className="text-2xl font-bold text-green-900">
              {borrows.filter(b => b.status === 'returned').length}
            </div>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <div className="text-sm text-red-600 font-medium">Quá hạn</div>
            <div className="text-2xl font-bold text-red-900">
              {borrows.filter(b => b.status === 'overdue').length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BorrowManagement;
