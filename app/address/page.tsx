'use client';

import { useEffect, useState } from 'react';
import { getAddresses, addAddress, removeAddress } from '@/services/addressService';
import { Address } from '@/types';
import Loader from '@/components/Loader';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import { FaTrash, FaMapMarkerAlt, FaPlus } from 'react-icons/fa';

const AddressSchema = Yup.object().shape({
    name: Yup.string().required('Required'),
    details: Yup.string().required('Required'),
    phone: Yup.string().matches(/^01[0125][0-9]{8}$/, 'Invalid phone').required('Required'),
    city: Yup.string().required('Required'),
});

export default function AddressPage() {
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);

    const fetchAddresses = async () => {
        try {
            const res = await getAddresses();
            setAddresses(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAddresses();
    }, []);

    const formik = useFormik({
        initialValues: {
            name: '',
            details: '',
            phone: '',
            city: '',
        },
        validationSchema: AddressSchema,
        onSubmit: async (values, { resetForm }) => {
            setLoading(true);
            try {
                // @ts-ignore
                const res = await addAddress(values);
                if (res.status === "success") {
                    toast.success("Address added");
                    setIsAdding(false);
                    resetForm();
                    // API returns updated addresses list in res.data usually
                    // or we refetch
                    await fetchAddresses();
                }
            } catch (error) {
                toast.error("Failed to add address");
            } finally {
                setLoading(false);
            }
        },
    });

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        setLoading(true);
        try {
            await removeAddress(id);
            toast.success("Address removed");
            await fetchAddresses();
        } catch (error) {
            toast.error("Failed to remove address");
            setLoading(false);
        }
    };

    if (loading && !isAdding) return <Loader fullScreen />;

    return (
        <div className="container-custom py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">My Addresses</h1>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="btn-primary flex items-center gap-2"
                >
                    <FaPlus /> Add New
                </button>
            </div>

            {isAdding && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8 max-w-2xl mx-auto">
                    <h2 className="text-xl font-bold mb-4">Add New Address</h2>
                    <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium mb-1">Label (e.g. Home, Work)</label>
                            <input
                                name="name"
                                type="text"
                                className="input-field"
                                onChange={formik.handleChange}
                                value={formik.values.name}
                            />
                            {formik.errors.name && <div className="text-red-500 text-xs">{formik.errors.name}</div>}
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium mb-1">Details</label>
                            <textarea
                                name="details"
                                className="input-field"
                                onChange={formik.handleChange}
                                value={formik.values.details}
                            ></textarea>
                            {formik.errors.details && <div className="text-red-500 text-xs">{formik.errors.details}</div>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">City</label>
                            <input
                                name="city"
                                type="text"
                                className="input-field"
                                onChange={formik.handleChange}
                                value={formik.values.city}
                            />
                            {formik.errors.city && <div className="text-red-500 text-xs">{formik.errors.city}</div>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Phone</label>
                            <input
                                name="phone"
                                type="tel"
                                className="input-field"
                                onChange={formik.handleChange}
                                value={formik.values.phone}
                            />
                            {formik.errors.phone && <div className="text-red-500 text-xs">{formik.errors.phone}</div>}
                        </div>
                        <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                            <button type="button" onClick={() => setIsAdding(false)} className="btn-secondary">Cancel</button>
                            <button type="submit" className="btn-primary">Save Address</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {addresses.map((addr) => (
                    <div key={addr._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative group">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="p-3 bg-green-50 text-primary rounded-lg">
                                <FaMapMarkerAlt size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">{addr.name}</h3>
                                <p className="text-gray-500 text-sm">{addr.city}</p>
                            </div>
                        </div>
                        <div className="space-y-2 text-gray-600 text-sm mb-4">
                            <p>{addr.details}</p>
                            <p className="font-medium">{addr.phone}</p>
                        </div>
                        <button
                            onClick={() => handleDelete(addr._id!)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-danger opacity-0 group-hover:opacity-100 transition-opacity p-2"
                        >
                            <FaTrash />
                        </button>
                    </div>
                ))}

                {addresses.length === 0 && !isAdding && (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        No addresses found. Add one to checkout faster.
                    </div>
                )}
            </div>
        </div>
    );
}
