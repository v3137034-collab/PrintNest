
import { useState } from "react";
import { Button, Input } from "@printnest/shared-ui";

function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm the PrintNest Admin Assistant. Ask me anything about managing your store.",
    },
  ]);

  const [question, setQuestion] = useState("");

  function generateResponse(message) {
    const text = message.toLowerCase();

    if (/\b(hello|hi|hey)\b/.test(text)) {
      return "Hello! Welcome to PrintNest Admin Assistant. I can help you manage products, orders, customers, reviews, custom requests, content, and store settings.";
    }

    if (text.includes("dashboard") || text.includes("report")) {
      return "Visit the Dashboard section to view total products, customers, orders, pending orders, custom requests, and revenue statistics.";
    }

    if (text.includes("order")) {
      return "Open Order Management to search orders, view customer and shipping details, update order status, and manage payment status.";
    }

    if (text.includes("product") || text.includes("catalog")) {
      return "Open Product Catalogue to add new products, upload product images, edit product information, update stock, and remove products.";
    }

    if (text.includes("categor")) {
      return "Open Categories to create, edit, activate, or delete product categories.";
    }

    if (text.includes("customer") || text.includes("user")) {
      return "Customer information is available through the order and review records. Customer registration and authentication are managed by the Accounts module.";
    }

    if (text.includes("review")) {
      return "Open Reviews Management to view customer feedback, approve or unapprove reviews, and delete inappropriate reviews.";
    }

    if (text.includes("faq") || text.includes("content") || text.includes("page")) {
      return "Open Content & FAQ Management to create website pages, edit page content, manage FAQs, and publish or unpublish entries.";
    }

    if (text.includes("setting") || text.includes("store")) {
      return "Open Store Settings to update store name, email, phone, address, currency, tax rate, shipping charge, and store availability.";
    }

    if (text.includes("request") || text.includes("custom")) {
      return "Open Custom Requests to review customer printing requirements, download uploaded design files, update request status, and add admin notes.";
    }

    if (text.includes("payment") || text.includes("refund")) {
      return "Payment status can be managed from Order Management. Open an order and update its payment status. Actual payment gateway processing and refunds require a separate payment integration.";
    }

    if (text.includes("shipping") || text.includes("delivery")) {
      return "Shipping charges can be configured in Store Settings. Individual order shipping addresses and order statuses are available in Order Management.";
    }

    if (text.includes("stock") || text.includes("inventory")) {
      return "You can manage product stock from Product Catalogue. Update the stock quantity when adding or editing a product.";
    }

    if (text.includes("logout") || text.includes("log out")) {
      return "Use the Logout option in the Admin Panel to end your administrator session.";
    }

    if (text.includes("help") || text.includes("what can you do")) {
      return "I can guide you through Dashboard, Products, Categories, Orders, Customers, Reviews, Custom Requests, Content & FAQs, and Store Settings. Ask me about any of these modules.";
    }

    return "I'm currently a rule-based PrintNest assistant, so I can answer predefined questions about store administration. Try asking about orders, products, categories, payments, shipping, reviews, custom requests, or settings.";
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) return;

    const userMessage = {
      role: "user",
      text: trimmedQuestion,
    };

    const assistantMessage = {
      role: "assistant",
      text: generateResponse(trimmedQuestion),
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      assistantMessage,
    ]);

    setQuestion("");
  }

  function clearChat() {
    setMessages([
      {
        role: "assistant",
        text: "Chat cleared. What would you like help with?",
      },
    ]);
  }

  const suggestions = [
    "How can I manage orders?",
    "How do I add products?",
    "How can I manage reviews?",
    "How do I update store settings?",
    "How do I manage custom requests?",
    "How can I update shipping charges?",
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>AI Assistant</h1>
          <p>Get help with managing your PrintNest store.</p>
        </div>

        <Button variant="secondary" onClick={clearChat}>
          Clear Chat
        </Button>
      </div>

      <section className="orders-list">
        <h2>PrintNest Assistant</h2>

        <div
          style={{
            minHeight: "300px",
            maxHeight: "450px",
            overflowY: "auto",
            padding: "15px",
            background: "#f8fafc",
            borderRadius: "8px",
            marginBottom: "20px",
          }}
        >
          {messages.map((message, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent:
                  message.role === "user"
                    ? "flex-end"
                    : "flex-start",
                marginBottom: "15px",
              }}
            >
              <div
                style={{
                  maxWidth: "75%",
                  padding: "12px 16px",
                  borderRadius: "12px",
                  background:
                    message.role === "user" ? "#dbeafe" : "#ffffff",
                  border: "1px solid #e2e8f0",
                  color: "#1e293b",
                }}
              >
                <strong>
                  {message.role === "user" ? "You" : "Assistant"}
                </strong>
                <p style={{ margin: "6px 0 0" }}>
                  {message.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <h3>Suggested Questions</h3>

        <div className="order-actions">
          {suggestions.map((suggestion) => (
            <Button
              key={suggestion}
              variant="secondary"
              onClick={() => setQuestion(suggestion)}
            >
              {suggestion}
            </Button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="order-filters"
          style={{ marginTop: "20px" }}
        >
          <Input
            label="Ask the Assistant"
            placeholder="Type your question..."
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
          />

          <Button type="submit" disabled={!question.trim()}>
            Send Message
          </Button>
        </form>
      </section>
    </div>
  );
}

export default AIAssistant;
