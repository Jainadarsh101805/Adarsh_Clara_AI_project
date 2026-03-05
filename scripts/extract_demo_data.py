import json
import os
import sys

def extract_demo_data(transcript_path, output_path):
    # Mock extraction logic for simulation
    # In a real app, this would use an LLM (Whisper/GPT)
    
    account_id = "account_001"
    company_name = "Example Fire Protection"
    
    memo = {
        "account_id": account_id,
        "company_name": company_name,
        "business_hours": {
            "days": None,
            "start": None,
            "end": None,
            "timezone": None
        },
        "office_address": "123 Safety Way, New York, NY",
        "services_supported": ["Fire Sprinkler", "Alarm Systems"],
        "emergency_definition": ["Sprinkler Leaks"],
        "emergency_routing_rules": ["Transfer to Dispatch"],
        "non_emergency_routing_rules": ["Take Message"],
        "call_transfer_rules": {
            "timeout_seconds": None,
            "retry_attempts": None
        },
        "integration_constraints": [],
        "after_hours_flow_summary": "Greet and check for sprinkler leaks.",
        "office_hours_flow_summary": "Greet and route to appropriate department.",
        "questions_or_unknowns": ["Exact business hours", "Timezone"],
        "notes": "Initial demo notes."
    }
    
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w") as f:
        json.dump(memo, f, indent=4)
    
    print(f"v1 Account Memo generated: {output_path}")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python extract_demo_data.py <transcript_path> <output_path>")
    else:
        extract_demo_data(sys.argv[1], sys.argv[2])
