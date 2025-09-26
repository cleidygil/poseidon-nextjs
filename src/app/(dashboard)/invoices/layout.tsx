const InvoiceLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <h1>Facturación</h1>
      {children}
    </div>
  );
};

export default InvoiceLayout;
