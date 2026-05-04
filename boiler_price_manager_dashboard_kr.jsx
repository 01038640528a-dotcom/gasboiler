export default function BoilerPriceManager() {
  const [items, setItems] = React.useState([
    {
      id: 1,
      brand: '경동나비엔',
      model: 'NCB353',
      type: '가스보일러',
      install: '포함',
      price: 850000,
    },
    {
      id: 2,
      brand: '귀뚜라미',
      model: '거꾸로 ECO',
      type: '가스보일러',
      install: '포함',
      price: 790000,
    },
  ]);

  const [form, setForm] = React.useState({
    brand: '',
    model: '',
    type: '가스보일러',
    install: '포함',
    price: '',
  });

  const [editingId, setEditingId] = React.useState(null);
  const [search, setSearch] = React.useState('');

  const exportToExcel = async () => {
    const XLSX = await import('xlsx');

    const worksheetData = items.map((item) => ({
      브랜드: item.brand,
      모델명: item.model,
      종류: item.type,
      설치비: item.install,
      가격: item.price,
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, '보일러가격표');

    XLSX.writeFile(workbook, '보일러_가격표.xlsx');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm({
      brand: '',
      model: '',
      type: '가스보일러',
      install: '포함',
      price: '',
    });
    setEditingId(null);
  };

  const handleSubmit = () => {
    if (!form.brand || !form.model || !form.price) {
      alert('브랜드, 모델명, 가격을 입력하세요.');
      return;
    }

    if (editingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...form,
                price: Number(form.price),
              }
            : item
        )
      );
    } else {
      setItems((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...form,
          price: Number(form.price),
        },
      ]);
    }

    resetForm();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      brand: item.brand,
      model: item.model,
      type: item.type,
      install: item.install,
      price: item.price,
    });
  };

  const handleDelete = (id) => {
    if (confirm('삭제할까?')) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredItems = items.filter((item) =>
    `${item.brand} ${item.model}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalCount = filteredItems.length;

  return (
    <div className="min-h-screen bg-slate-100 p-3 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <div className="bg-white rounded-3xl shadow-sm p-4 md:p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">보일러 가격표 관리</h1>
            <p className="text-slate-500 mt-2">
              모델별 가격 수정 및 관리 가능
            </p>
          </div>

          <div className="bg-slate-100 px-5 py-3 rounded-2xl text-center min-w-[140px]">
            <div className="text-sm text-slate-500">등록 제품</div>
            <div className="text-2xl font-bold">{totalCount}개</div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-white rounded-3xl shadow-sm p-4 md:p-6 xl:col-span-1 space-y-4">
            <h2 className="text-xl font-semibold">
              {editingId ? '가격 수정' : '제품 등록'}
            </h2>

            <div>
              <label className="text-sm font-medium">브랜드</label>
              <input
                type="text"
                name="brand"
                value={form.brand}
                onChange={handleChange}
                className="w-full mt-1 border rounded-2xl px-4 py-4 text-base"
                placeholder="예: 경동나비엔"
              />
            </div>

            <div>
              <label className="text-sm font-medium">모델명</label>
              <input
                type="text"
                name="model"
                value={form.model}
                onChange={handleChange}
                className="w-full mt-1 border rounded-2xl px-4 py-4 text-base"
                placeholder="예: NCB353"
              />
            </div>

            <div>
              <label className="text-sm font-medium">제품 종류</label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="w-full mt-1 border rounded-2xl px-4 py-4 text-base"
              >
                <option>가스보일러</option>
                <option>기름보일러</option>
                <option>전기보일러</option>
                <option>온수기</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">설치비</label>
              <select
                name="install"
                value={form.install}
                onChange={handleChange}
                className="w-full mt-1 border rounded-2xl px-4 py-4 text-base"
              >
                <option>포함</option>
                <option>별도</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">가격</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                className="w-full mt-1 border rounded-2xl px-4 py-4 text-base"
                placeholder="가격 입력"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleSubmit}
                className="flex-1 bg-black text-white py-4 rounded-2xl font-semibold hover:opacity-90 text-base"
              >
                {editingId ? '수정 완료' : '제품 등록'}
              </button>

              <button
                onClick={resetForm}
                className="px-5 py-4 border rounded-2xl font-medium text-base"
              >
                초기화
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm p-4 md:p-6 xl:col-span-2 overflow-hidden">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-5">
              <h2 className="text-xl font-semibold">가격표 목록</h2>

              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <button
                onClick={exportToExcel}
                className="bg-emerald-600 text-white px-5 py-4 rounded-2xl font-semibold whitespace-nowrap"
              >
                엑셀 저장
              </button>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="브랜드 또는 모델 검색"
                className="border rounded-2xl px-4 py-4 w-full md:w-72 text-base"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-100 text-left">
                    <th className="p-4 rounded-l-2xl">브랜드</th>
                    <th className="p-4">모델명</th>
                    <th className="p-4">종류</th>
                    <th className="p-4">설치비</th>
                    <th className="p-4">가격</th>
                    <th className="p-4 rounded-r-2xl">관리</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="p-4 font-medium">{item.brand}</td>
                      <td className="p-4">{item.model}</td>
                      <td className="p-4">{item.type}</td>
                      <td className="p-4">{item.install}</td>
                      <td className="p-4 font-semibold">
                        {item.price.toLocaleString()}원
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col sm:flex-row gap-2">
                          <button
                            onClick={() => handleEdit(item)}
                            className="px-4 py-2 rounded-xl border text-sm"
                          >
                            수정
                          </button>

                          <button
                            onClick={() => handleDelete(item.id)}
                            className="px-4 py-2 rounded-xl border text-sm"
                          >
                            삭제
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
