import React, { useState } from 'react';
import { FileText, IndianRupee, Package, User, Phone } from 'lucide-react';

const BillForm = ({ onSubmit }) => {
    const [customerName, setCustomerName] = useState('');
    const [customerNumber, setCustomerNumber] = useState('');
    const [items, setItems] = useState([
        { productName: '', price: '', qty: '', tax: '' }
    ]);

    const handleCustomerChange = (e) => {
        setCustomerName(e.target.value);
    };

    const handleItemChange = (index, e) => {
        const { name, value } = e.target;
        const newItems = [...items];
        newItems[index][name] = value;
        setItems(newItems);
    };

    const addItem = () => {
        setItems([...items, { productName: '', price: '', qty: '', tax: '' }]);
    };

    const removeItem = (index) => {
        if (items.length > 1) {
            const newItems = items.filter((_, i) => i !== index);
            setItems(newItems);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ customerName, customerNumber, items });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="customerName">Customer Name</label>
                <div style={{ position: 'relative' }}>
                    <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input
                        type="text"
                        id="customerName"
                        name="customerName"
                        value={customerName}
                        onChange={handleCustomerChange}
                        placeholder="John Doe"
                        style={{ paddingLeft: '2.5rem' }}
                        required
                    />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="customerNumber">Customer Number</label>
                <div style={{ position: 'relative' }}>
                    <Phone size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input
                        type="tel"
                        id="customerNumber"
                        name="customerNumber"
                        value={customerNumber}
                        onChange={(e) => setCustomerNumber(e.target.value)}
                        placeholder="1234567890"
                        style={{ paddingLeft: '2.5rem' }}
                        required
                    />
                </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Products</label>
                {items.map((item, index) => (
                    <div key={index} style={{
                        backgroundColor: '#f8fafc',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        marginBottom: '1rem',
                        border: '1px solid #e2e8f0'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b' }}>Item {index + 1}</span>
                            {items.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeItem(index)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: '#ef4444',
                                        cursor: 'pointer',
                                        fontSize: '0.875rem',
                                        padding: 0,
                                        width: 'auto',
                                        minHeight: 'auto'
                                    }}
                                >
                                    Remove
                                </button>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor={`productName-${index}`} style={{ fontSize: '0.875rem' }}>Product Name</label>
                            <div style={{ position: 'relative' }}>
                                <Package size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input
                                    type="text"
                                    id={`productName-${index}`}
                                    name="productName"
                                    value={item.productName}
                                    onChange={(e) => handleItemChange(index, e)}
                                    placeholder="Gaming Laptop"
                                    style={{ paddingLeft: '2.5rem' }}
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid-3-cols">
                            <div className="form-group">
                                <label htmlFor={`price-${index}`} style={{ fontSize: '0.875rem' }}>Price (₹)</label>
                                <div style={{ position: 'relative' }}>
                                    <IndianRupee size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                    <input
                                        type="number"
                                        id={`price-${index}`}
                                        name="price"
                                        value={item.price}
                                        onChange={(e) => handleItemChange(index, e)}
                                        placeholder="0.00"
                                        min="0"
                                        step="0.01"
                                        style={{ paddingLeft: '2.5rem' }}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor={`qty-${index}`} style={{ fontSize: '0.875rem' }}>Qty</label>
                                <input
                                    type="number"
                                    id={`qty-${index}`}
                                    name="qty"
                                    value={item.qty}
                                    onChange={(e) => handleItemChange(index, e)}
                                    placeholder="1"
                                    min="1"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor={`tax-${index}`} style={{ fontSize: '0.875rem' }}>Tax (%)</label>
                                <input
                                    type="number"
                                    id={`tax-${index}`}
                                    name="tax"
                                    value={item.tax}
                                    onChange={(e) => handleItemChange(index, e)}
                                    placeholder="0"
                                    min="0"
                                    step="0.1"
                                    required
                                />
                            </div>
                        </div>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={addItem}
                    style={{
                        width: '100%',
                        backgroundColor: '#fff',
                        color: '#2563eb',
                        border: '1px dashed #2563eb',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    + Add Another Item
                </button>
            </div>

            <button type="submit">
                <FileText size={20} />
                Generate Invoice
            </button>
        </form>
    );
};

export default BillForm;
