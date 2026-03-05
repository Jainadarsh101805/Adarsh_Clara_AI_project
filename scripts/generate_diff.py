import json
import sys

def generate_diff(v1_path, v2_path, diff_path):
    with open(v1_path, "r") as f:
        v1 = json.load(f)
    with open(v2_path, "r") as f:
        v2 = json.load(f)
    
    changelog = "# CHANGELOG - Account 001\n\n## Version 1 -> Version 2\n\n"
    
    if v1["business_hours"] != v2["business_hours"]:
        changelog += f"- **Business hours added:** {v2['business_hours']['days']} {v2['business_hours']['start']}–{v2['business_hours']['end']} {v2['business_hours']['timezone']}\n"
    
    if len(v1["emergency_definition"]) != len(v2["emergency_definition"]):
        new_items = [i for i in v2["emergency_definition"] if i not in v1["emergency_definition"]]
        changelog += f"- **Emergency definition updated:** {', '.join(new_items)}\n"
        
    if v1["call_transfer_rules"] != v2["call_transfer_rules"]:
        changelog += f"- **Transfer timeout added:** {v2['call_transfer_rules']['timeout_seconds']} seconds\n"
        
    if len(v1["integration_constraints"]) != len(v2["integration_constraints"]):
        new_const = [i for i in v2["integration_constraints"] if i not in v1["integration_constraints"]]
        changelog += f"- **Integration constraint added:** {', '.join(new_const)}\n"

    with open(diff_path, "w") as f:
        f.write(changelog)
    
    print(f"Changelog generated: {diff_path}")

if __name__ == "__main__":
    if len(sys.argv) < 4:
        print("Usage: python generate_diff.py <v1_path> <v2_path> <diff_path>")
    else:
        generate_diff(sys.argv[1], sys.argv[2], sys.argv[3])
