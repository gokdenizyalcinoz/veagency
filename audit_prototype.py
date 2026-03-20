import pandas as pd
import os
import time

def simulate_audit(file_path):
    print(f"\n[ SYSTEM ] > INITIALIZING_NEXUS_PROTOCOL_")
    time.sleep(1)
    
    # Check if file exists
    if not os.path.exists(file_path):
        print(f"[ SYSTEM ] > ⚠️ Source data '{file_path}' missing. Aborting forensic scan.")
        return

    print(f"[ INTEL_ANALYST ] > Extracting data from {file_path}...")
    time.sleep(1)
    
    # Support for XLSX and CSV
    if file_path.endswith('.csv'):
        df = pd.read_csv(file_path)
    else:
        df = pd.read_excel(file_path)
    
    # Calculate Metrics (Forensic Standard)
    closed_df = df[df['Deal_Status'].str.lower() == 'closed']
    pending_df = df[df['Deal_Status'].str.lower() == 'pending']
    
    total_rev = closed_df['Revenue'].sum()
    leakage_rev = pending_df['Revenue'].sum()
    efficiency = (len(closed_df) / len(df)) * 100 if len(df) > 0 else 0
    
    # Identify Top Rep (Growth Hook)
    top_rep = "N/A"
    if not closed_df.empty:
        top_rep = closed_df.groupby('Representative')['Revenue'].sum().idxmax()

    print("[ COMPLIANCE_WARDEN ] > Verifying regulatory stance and risk vectors...")
    time.sleep(1)
    
    print("\n" + "—"*50)
    print("💎 VEA_INTEL: FORENSIC GROWTH REPORT 💎")
    print("—"*50)
    print(f"💰 PROJECTED GTV RECOVERY: ${total_rev:,.2f}")
    print(f"⏳ PIPELINE LEAKAGE FOUND: ${leakage_rev:,.2f}")
    print(f"🔥 EFFICIENCY RATING: {efficiency:.1f}%")
    print("—"*50)
    print(f"💡 [ GROWTH_HACKER ] > ACTIONABLE_INTEL:")
    print(f"   Master Agent {top_rep} identified as primary growth vector.")
    print(f"   Recommendation: Clone {top_rep}'s workflow via Phase 3 Build.")
    print("—"*50 + "\n")

if __name__ == "__main__":
    # Ensure dependencies are available
    try:
        import pandas as pd
    except ImportError:
        print("[ SYSTEM ] > ❌ Error: 'pandas' library not found. Install it with 'pip install pandas'.")
        exit(1)

    # Test with CSV first if it exists
    test_file = "sample_data.csv"
    if os.path.exists(test_file):
        simulate_audit(test_file)
    else:
        # Fallback search for any CSV/XLSX
        files = [f for f in os.listdir('.') if f.endswith(('.csv', '.xlsx'))]
        if files:
            print(f"[ SYSTEM ] > Using available data file: {files[0]}")
            simulate_audit(files[0])
        else:
            print("[ SYSTEM ] > ⚠️ No test file found. Please create 'sample_data.csv' or provide a data source.")

