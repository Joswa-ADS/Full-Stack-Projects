function ContactCard({ contact }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{contact.name}</h3>
      <p>{contact.email}</p>
    </div>
  );
}

export default ContactCard;
