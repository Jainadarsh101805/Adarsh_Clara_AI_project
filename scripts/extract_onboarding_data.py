import json
import os
import sys

def update_onboarding_data(v1_path, onboarding_path, output_path):
    with open(v1_path, "r") as f:
        v2_memo = json.load(f)
    
    # Mock onboarding updates
    v2_memo["business_hours"] = {
        "days": "Monday-Friday",
        "start": "8:00 AM",
        "end": "5:00 PM",
        "timezone": "EST"
    }
    v2_memo["emergency_definition"].append("Fire Alarm Trigger")
    v2_memo["call_transfer_rules"] = {
        "timeout_seconds": 60,
        "retry_attempts": 2
    }
    v2_memo["integration_constraints"].append("Never create sprinkler jobs in ServiceTrade")
    v2_memo["questions_or_unknowns"] = [] # Cleared after onboarding
    
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w") as f:
        json.dump(v2_memo, f, indent=4)
    
    print(f"v2 Account Memo generated: {output_path}")

if __name__ == "__main__":
    if len(sys.argv) < 4:
        print("Usage: python extract_onboarding_data.py <v1_path> <onboarding_path> <output_path>")
    else:
        update_onboarding_data(sys.argv[1], sys.argv[2], sys.argv[3])
