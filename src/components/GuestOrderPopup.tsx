import React from 'react';
import {
  X,
  Download,
  Package,
  MapPin,
  Phone,
  Mail,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { formatPrice } from '@/utils/currency';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface OrderItem {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  weight: string;
  category: string;
}

interface GuestOrderData {
  orderNumber: string;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  items: OrderItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  codFee: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  deliveryAddress: {
    plotNumber: string;
    buildingName?: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  };
  orderDate: string;
  couponCode?: string;
}

interface GuestOrderPopupProps {
  isOpen: boolean;
  onClose: () => void;
  orderData: GuestOrderData;
}

const BRAND_NAME = 'TDA Collections';
const SUPPORT_EMAIL = 'support@tdacollections.in';

const GuestOrderPopup: React.FC<GuestOrderPopupProps> = ({
  isOpen,
  onClose,
  orderData
}) => {
  if (!isOpen) return null;

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;

    doc.setFontSize(20);
    doc.text(BRAND_NAME, 20, 25);

    doc.setFontSize(16);
    doc.text('Order Receipt', 20, 40);

    doc.setFontSize(12);
    doc.text(`Order #: ${orderData.orderNumber}`, 20, 55);
    doc.text(`Date: ${formatDate(orderData.orderDate)}`, 20, 65);
    doc.text(`Payment: ${orderData.paymentMethod.toUpperCase()}`, 20, 75);

    doc.setFontSize(14);
    doc.text('Customer Information', 20, 95);
    doc.setFontSize(10);
    doc.text(`Name: ${orderData.customerInfo.name}`, 20, 105);
    doc.text(`Email: ${orderData.customerInfo.email}`, 20, 115);
    doc.text(`Phone: ${orderData.customerInfo.phone}`, 20, 125);

    doc.setFontSize(14);
    doc.text('Delivery Address', 20, 145);
    doc.setFontSize(10);

    const address = `${orderData.deliveryAddress.plotNumber}${
      orderData.deliveryAddress.buildingName
        ? ', ' + orderData.deliveryAddress.buildingName
        : ''
    }, ${orderData.deliveryAddress.street}, ${orderData.deliveryAddress.city}, ${orderData.deliveryAddress.state} - ${orderData.deliveryAddress.pincode}`;

    const splitAddress = doc.splitTextToSize(address, pageWidth - 40);
    doc.text(splitAddress, 20, 155);

    const tableData = orderData.items.map((item) => [
      item.name,
      item.weight,
      item.quantity.toString(),
      `₹${item.price}`,
      `₹${item.price * item.quantity}`,
    ]);

    (doc as any).autoTable({
      head: [['Item', 'Weight', 'Qty', 'Price', 'Total']],
      body: tableData,
      startY: 180,
      styles: { fontSize: 9 },
    });

    let y = (doc as any).lastAutoTable.finalY + 15;
    doc.setFontSize(12);
    doc.text(`Subtotal: ₹${orderData.subtotal}`, 20, y);
    y += 8;
    doc.text(`Tax: ₹${orderData.tax}`, 20, y);
    y += 8;
    doc.text(`Delivery Fee: ${orderData.deliveryFee === 0 ? 'FREE' : '₹' + orderData.deliveryFee}`, 20, y);
    y += 8;

    if (orderData.discount > 0) {
      doc.text(`Discount: -₹${orderData.discount}`, 20, y);
      y += 8;
    }

    doc.setFontSize(14);
    doc.text(`Total: ₹${orderData.total}`, 20, y + 10);

    doc.setFontSize(8);
    doc.text(`Thank you for shopping with ${BRAND_NAME}`, 20, doc.internal.pageSize.height - 20);
    doc.text(`Support: ${SUPPORT_EMAIL}`, 20, doc.internal.pageSize.height - 10);

    doc.save(`Order_${orderData.orderNumber}.pdf`);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-black">
              Order Placed Successfully
            </h2>
            <p className="text-gray-600">Order #{orderData.orderNumber}</p>
          </div>

          <div className="flex gap-2">
            <Button onClick={generatePDF} size="sm">
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button variant="ghost" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Warning */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm text-amber-800 font-medium">
              This is a guest order. Please download your receipt before closing.
            </p>
          </div>

          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" /> Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span>Date</span>
                <span>{formatDate(orderData.orderDate)}</span>
              </div>
              <div className="flex justify-between">
                <span>Status</span>
                <Badge className={getStatusColor(orderData.paymentStatus)}>
                  {orderData.paymentStatus}
                </Badge>
              </div>
              <Separator />
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>{formatPrice(orderData.total)}</span>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="flex gap-4">
            <Button className="flex-1" onClick={generatePDF}>
              Download Receipt
            </Button>
            <Button variant="outline" className="flex-1" onClick={onClose}>
              Close
            </Button>
          </div>

          {/* Signup */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">
              Want to track future orders?
            </h3>
            <p className="text-blue-700 text-sm mb-3">
              Create an account with {BRAND_NAME}.
            </p>
            <Button size="sm" onClick={() => (window.location.href = '/auth')}>
              Create Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestOrderPopup;
