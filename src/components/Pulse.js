import {useState} from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';

const payment = {id:'pay_demo_01', amount:1250, currency:'USD', status:'succeeded'};
const input = {amount:1250, currency:'USD', source:'tok_demo_ok'};
const refund = {id:'ref_demo_01', payment_id:payment.id, amount:1250, status:'succeeded'};
const scenarios = {
  'Successful payment': [input,201,payment,'Store the payment ID. Confirm the amount and currency before fulfilment.'],
  'Invalid request': [{...input,amount:0},400,{error:'invalid_amount',field:'amount'},'Use a positive integer in cents. Correct the request and use a new key.'],
  'Declined payment': [{...input,source:'tok_demo_decline'},402,{...payment,status:'declined',error:'payment_declined'},'Ask for another payment method. Do not retry this source automatically.'],
  'Payment timeout': [{...input,source:'tok_demo_timeout'},504,{error:'timeout',payment_id:payment.id},'Retrieve the payment before retrying. A timeout is not proof of failure.'],
  'Successful refund': [{amount:1250},201,refund,'Record the refund ID. Retrieve the payment to confirm its refunded status.'],
  'Retrieve payment': [null,200,payment,'Compare the returned ID with the one requested.'],
};
const json = value => JSON.stringify(value,null,2);
function request(name) {
  const [body,status,result,tip] = scenarios[name];
  const path = '/v1/payments' + (!body ? '/pay_demo_01' : result.payment_id && status === 201 ? '/pay_demo_01/refunds' : '');
  const method = body ? 'POST' : 'GET';
  const headers = {Authorization:'Bearer pp_test_demo'};
  if (body) Object.assign(headers, {'Content-Type':'application/json','Idempotency-Key':'demo-'+name.toLowerCase().replaceAll(' ','-')});
  return {body,status,result,tip,path,method,headers};
}

export function Example({name}) {
  const {body,method,path,headers,status,result} = request(name);
  const url = 'https://api.pulsepay.example'+path;
  const curl = ['curl -X '+method+" '"+url+"'",...Object.entries(headers).map(([k,v])=>"-H '"+k+': '+v+"'")];
  if (body) curl.push("-d '"+JSON.stringify(body)+"'");
  const js = 'const response = await fetch("'+url+'", '+json({method,headers,...(body ? {body:JSON.stringify(body)} : {})})+');\nconsole.log(response.status, await response.json());';
  const py = 'import requests\n\nresponse = requests.'+method.toLowerCase()+'(\n    "'+url+'",\n    headers='+JSON.stringify(headers)+',\n'+(body?'    json='+JSON.stringify(body)+',\n':'')+'    timeout=10,\n)\nprint(response.status_code, response.json())';
  return <>
    <Tabs groupId="language">
      <TabItem value="curl" label="cURL"><CodeBlock language="bash">{curl.join(' '+String.fromCharCode(92)+'\n  ')}</CodeBlock></TabItem>
      <TabItem value="js" label="JavaScript"><CodeBlock language="javascript">{js}</CodeBlock></TabItem>
      <TabItem value="py" label="Python"><CodeBlock language="python">{py}</CodeBlock></TabItem>
    </Tabs>
    <CodeBlock language="json" title={'HTTP '+status}>{json(result)}</CodeBlock>
  </>;
}

export default function Pulse() {
  const [name,setName] = useState('Successful payment');
  const {method,path,headers,body,status,result,tip} = request(name);
  return <section className="sandbox">
    <strong>Simulated sandbox</strong>
    <label>Choose a scenario
      <select value={name} onChange={e=>setName(e.target.value)}>
        {Object.keys(scenarios).map(key=><option key={key}>{key}</option>)}
      </select>
    </label>
    <CodeBlock language="http">{[method+' '+path,...Object.entries(headers).map(([k,v])=>k+': '+v),body?'\n'+json(body):''].join('\n')}</CodeBlock>
    <div aria-live="polite">
      <CodeBlock language="json" title={'HTTP '+status}>{json(result)}</CodeBlock>
      <p>{tip}</p>
    </div>
  </section>;
}
