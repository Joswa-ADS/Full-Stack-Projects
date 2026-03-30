import ContactCard from "./ContactCard";

function ContactList({ contacts }) {
  return (
    <div>
      {contacts.map((contact, index) => (
        <ContactCard key={index} contact={contact} />
      ))}
    </div>
  );
}

export default ContactList;
