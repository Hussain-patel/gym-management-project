"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Invoice {
  id: string
  memberName: string
  amount: number
}

interface PaymentFormProps {
  invoice: Invoice
  onSubmit: (amount: number) => void
  onCancel: () => void
}

export default function PaymentForm({ invoice, onSubmit, onCancel }: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [cardData, setCardData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setCardData({
      ...cardData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(invoice.amount)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Amount Display */}
      <div className="bg-muted p-4 rounded-lg">
        <p className="text-sm text-muted-foreground mb-1">Amount to Pay</p>
        <p className="text-2xl font-bold text-foreground">${invoice.amount.toFixed(2)}</p>
      </div>

      {/* Payment Method */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Payment Method</label>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
        >
          <option value="card">Credit/Debit Card</option>
          <option value="bank">Bank Transfer</option>
          <option value="check">Check</option>
        </select>
      </div>

      {/* Card Details */}
      {paymentMethod === "card" && (
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Cardholder Name</label>
            <Input
              type="text"
              name="cardholderName"
              value={cardData.cardholderName}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Card Number</label>
            <Input
              type="text"
              name="cardNumber"
              value={cardData.cardNumber}
              onChange={handleChange}
              placeholder="1234 5678 9012 3456"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Expiry Date</label>
              <Input
                type="text"
                name="expiryDate"
                value={cardData.expiryDate}
                onChange={handleChange}
                placeholder="MM/YY"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">CVV</label>
              <Input type="text" name="cvv" value={cardData.cvv} onChange={handleChange} placeholder="123" required />
            </div>
          </div>
        </div>
      )}

      {/* Bank Transfer Info */}
      {paymentMethod === "bank" && (
        <div className="bg-muted p-4 rounded-lg text-sm space-y-2 text-foreground">
          <p>
            <strong>Bank Name:</strong> ABC Bank
          </p>
          <p>
            <strong>Account Number:</strong> 123456789
          </p>
          <p>
            <strong>Routing Number:</strong> 987654321
          </p>
          <p>
            <strong>Reference:</strong> {invoice.id}
          </p>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
          Confirm Payment
        </Button>
        <Button type="button" onClick={onCancel} className="flex-1 bg-muted hover:bg-muted/80 text-foreground">
          Cancel
        </Button>
      </div>
    </form>
  )
}
