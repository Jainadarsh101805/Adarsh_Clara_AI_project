import json
import sys
import os

def generate_agent_prompt(memo_path, output_path, version="v1"):
    with open(memo_path, "r") as f:
        memo = json.load(f)
    
    company_name = memo.get("company_name", "your company")
    
    prompt = f"""You are Clara, an AI voice agent answering calls for {company_name}.
Your role is to gather essential information and route calls appropriately.
Never invent company policies or procedures.
You must follow the routing rules defined in the configuration.

----------------------------------
BUSINESS HOURS FLOW
1. Greet the caller politely.
2. Ask the purpose of their call.
3. Collect the caller's full name and callback phone number.
4. Identify whether the request is emergency or non-emergency.
5. If the request requires transfer, transfer the call.
6. If transfer fails, apologize and inform the caller that dispatch will follow up.
7. Ask if the caller needs anything else.
8. Close the call politely.

----------------------------------
AFTER HOURS FLOW
1. Greet the caller.
2. Ask for the purpose of the call.
3. Determine whether the issue is an emergency.
If emergency:
    Immediately collect: Name, Phone, Service address.
    Attempt transfer.
    If fails: Apologize and confirm dispatch follow-up.
If non-emergency:
    Collect details.
    Inform handled during business hours.
Always end by asking if they need anything else.
"""

    spec = {
        "agent_name": f"Clara - {company_name}",
        "version": version,
        "voice_style": "calm professional",
        "timezone": memo["business_hours"].get("timezone", "unknown"),
        "business_hours": f"{memo['business_hours'].get('days', 'unknown')} {memo['business_hours'].get('start', 'unknown')}-{memo['business_hours'].get('end', 'unknown')}",
        "system_prompt": prompt,
        "call_transfer_protocol": "Transfer to dispatch if emergency",
        "transfer_fail_protocol": "Apologize and inform dispatch follow up"
    }

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w") as f:
        json.dump(spec, f, indent=4)
    
    print(f"Agent spec {version} generated: {output_path}")

if __name__ == "__main__":
    if len(sys.argv) < 4:
        print("Usage: python generate_agent_prompt.py <memo_path> <output_path> <version>")
    else:
        generate_agent_prompt(sys.argv[1], sys.argv[2], sys.argv[3])
