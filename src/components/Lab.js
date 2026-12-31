import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

const examples = [
  ['Merchant instructions','The merchant is required to perform the initiation of the transaction by providing the necessary details in the respective fields and subsequently clicking on the process payment option.',
    <><strong>Process a payment</strong><ol><li>Enter the payment amount.</li><li>Provide the customer’s payment details.</li><li>Select <strong>Process Payment</strong>.</li><li>Issue a receipt only if the status is <strong>Paid</strong>. If no result appears, check payment history before trying again.</li></ol></>,
    ['Cut filler and replaced passive voice with direct instructions.','Added a task heading and numbered the steps.','Named the interface action and added a check for the outcome.']],
  ['API error','Error 400: Invalid value. Try again.',
    <><strong>400 · invalid_amount</strong><p>Enter a positive integer in minor units. For USD 12.50, send <code>1250</code> in <code>amount</code>. No payment was created.</p></>,
    ['Named the field and its required type.','Showed the currency conversion rather than asking readers to infer it.','Clarified whether a retry could create a second charge.']],
  ['Troubleshooting','Reset the terminal, get in touch with support, check the connection and see if the transaction worked. You might have to try again.',
    <><strong>Terminal shows no result</strong><ol><li>Check the payment history for the original reference before retrying.</li><li>If it shows <strong>Paid</strong>, issue the receipt. Do not repeat the payment.</li><li>If the status is unknown, reconnect the terminal and refresh the history.</li><li>If it remains unknown, give support the reference and time. Do not share card details.</li></ol></>,
    ['Put the lowest-risk check first.','Separated a completed payment from an unknown outcome.','Replaced a vague escalation with the details support needs.']],
];

export default function Lab() {
  return examples.map(([name,before,after,why]) => <section key={name}>
    <h3>{name}</h3>
    <Tabs>
      <TabItem value="before" label="Before"><p>{before}</p></TabItem>
      <TabItem value="after" label="After">{after}</TabItem>
      <TabItem value="why" label="Why I changed it"><ul>{why.map(item => <li key={item}>{item}</li>)}</ul></TabItem>
    </Tabs>
  </section>);
}
