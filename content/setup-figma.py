#!/usr/bin/env python3

import re
import os
import sys
import shutil

def main():
    if len(sys.argv) < 4:
        print("Usage: python3 setup-figma.py <figma-content-path> <output-code-file> <assets-dir>")
        print("Example: python3 setup-figma.py /home/ubuntu/upload/figma/{fileId}/{frameId}/content/ /home/ubuntu/project/src/pages/Home.tsx /home/ubuntu/project/public")
        sys.exit(1)
    
    figma_content_path = sys.argv[1]
    output_file = sys.argv[2]
    project_assets_dir = sys.argv[3]
    
    # Construct figma paths
    code_file = os.path.join(figma_content_path, 'code.jsx')
    
    # Get output file directory to check if it exists
    output_dir = os.path.dirname(output_file)
    if not os.path.exists(output_dir):
        print(f"Error: Output directory does not exist: {output_dir}")
        sys.exit(1)
    
    # Read the original code
    try:
        with open(code_file, 'r') as f:
            content = f.read()
    except FileNotFoundError:
        print(f"Error: File {code_file} not found")
        sys.exit(1)
    
    # Construct figma assets directory path
    figma_assets_dir = os.path.join(figma_content_path, 'assets')
    
    # Check if figma assets directory exists
    if not os.path.exists(figma_assets_dir):
        print(f"Warning: Figma assets directory {figma_assets_dir} not found")
        print("Available assets will be skipped")
        figma_available_assets = []
    else:
        figma_available_assets = os.listdir(figma_assets_dir)
    
    # Ensure project assets directory exists
    if not os.path.exists(project_assets_dir):
        os.makedirs(project_assets_dir, exist_ok=True)
        print(f"Created project assets directory: {project_assets_dir}")
    
    # Create mapping from placeholder URL to asset file
    url_to_asset = {}
    
    # Asset mapping based on the extracted assets
    asset_map = {
        "117:347": "117-347.svg",
        "117:349": "117-349.svg",
        "117:351": "117-351.svg",
        "117:353": "117-353.svg",
        "117:355": "117-355.webp",
        "117:361": "117-361.webp",
        "117:376": "117-376.webp",
        "117:377": "117-377.webp",
        "117:381": "117-381.webp",
        "117:382": "117-382.webp",
        "117:383": "117-383.webp",
        "117:387": "117-387.webp",
        "117:388": "117-388.webp",
        "117:410": "117-410.webp",
        "117:411": "117-411.webp",
        "117:412": "117-412.webp",
        "117:415": "117-415.webp",
        "117:416": "117-416.webp",
        "117:420": "117-420.webp",
        "117:421": "117-421.webp",
        "117:422": "117-422.webp",
        "117:462": "117-462.webp",
        "117:466": "117-466.svg",
        "117:471": "117-471.svg",
        "117:474": "117-474.webp",
        "117:475": "117-475.webp",
        "117:495": "117-495.webp",
        "117:496": "117-496.webp",
        "117:497": "117-497.webp",
        "117:498": "117-498.webp",
        "117:499": "117-499.webp",
        "117:500": "117-500.webp",
        "117:501": "117-501.webp",
        "117:502": "117-502.webp",
        "117:503": "117-503.webp",
        "I117:449;117:410": "I117-449;117-410.webp",
        "I117:449;117:411": "I117-449;117-411.webp",
        "I117:449;117:412": "I117-449;117-412.webp",
        "I117:449;117:415": "I117-449;117-415.webp",
        "I117:449;117:416": "I117-449;117-416.webp",
        "I117:449;117:420": "I117-449;117-420.webp",
        "I117:449;117:421": "I117-449;117-421.webp",
        "I117:449;117:439": "I117-449;117-439.svg",
        "I117:449;117:444": "I117-449;117-444.svg",
        "I117:449;117:447;7677:9": "I117-449;117-447;7677-9.svg",
        "I117:450;117:410": "I117-450;117-410.webp",
        "I117:450;117:411": "I117-450;117-411.webp",
        "I117:450;117:412": "I117-450;117-412.webp",
        "I117:450;117:415": "I117-450;117-415.webp",
        "I117:450;117:416": "I117-450;117-416.webp",
        "I117:450;117:420": "I117-450;117-420.webp",
        "I117:451;117:416": "I117-451;117-416.webp",
        "I117:453;117:410": "I117-453;117-410.webp",
        "I117:453;117:411": "I117-453;117-411.webp",
        "I117:453;117:412": "I117-453;117-412.webp",
        "I117:453;117:415": "I117-453;117-415.webp",
        "I117:454;117:410": "I117-454;117-410.webp",
        "I117:454;117:411": "I117-454;117-411.webp",
        "I117:454;117:412": "I117-454;117-412.webp",
        "I117:455;117:410": "I117-455;117-410.webp",
        "I117:455;117:411": "I117-455;117-411.webp",
        "I117:456;117:410": "I117-456;117-410.webp",
        "I117:485;1:77": "I117-485;1-77.svg"
    }
    
    # Process each known asset
    for node_id, expected_filename in asset_map.items():
        placeholder_url = f"https://placehold.com/{node_id}"
        
        # Check if the asset file exists in figma assets directory
        figma_asset_path = os.path.join(figma_assets_dir, expected_filename)
        project_asset_path = os.path.join(project_assets_dir, expected_filename)
        
        if os.path.exists(figma_asset_path):
            # Only copy if asset does not already exist in project
            if not os.path.exists(project_asset_path):
                shutil.copy2(figma_asset_path, project_asset_path)
            
            # Reference assets with /filename (public folder style)
            url_to_asset[placeholder_url] = f"/{expected_filename}"
    
    # Find all placeholder URLs in the original content
    import re
    all_placeholder_urls = set(re.findall(r'https://placehold\.com/[^"]+', content))
    
    # Replace placeholder URLs in content
    replacements_made = 0
    replaced_urls = set()
    for url, public_path in url_to_asset.items():
        old_pattern = f'src="{url}"'
        new_pattern = f'src="{public_path}"'
        if old_pattern in content:
            content = content.replace(old_pattern, new_pattern)
            replacements_made += 1
            replaced_urls.add(url)
    
    # Determine the component name from output file
    component_name = os.path.splitext(os.path.basename(output_file))[0]
    if component_name == 'index':
        component_name = os.path.basename(os.path.dirname(output_file)).title()
    
    # Create the complete React component (no imports needed for public assets)
    react_component = f'''export default function {component_name}() {{
  return (
    {content}
  )
}}
'''
    
    # Write to specified output file
    with open(output_file, 'w') as f:
        f.write(react_component)
    
    print(f"\n🎉 Asset replacement completed!")
    print(f"   - Assets in map: {len(asset_map)}")
    print(f"   - Assets found in directory: {len(url_to_asset)}")
    print(f"   - Replacements made in code: {replacements_made}")
    print(f"   - Output file: {output_file}")
    
    # Report any issues
    missing_files = len(asset_map) - len(url_to_asset)
    found_but_not_replaced = len(url_to_asset) - replacements_made
    
    # Find placeholder URLs that are still in the code (not replaced)
    unreplaced_placeholders = all_placeholder_urls - replaced_urls
    
    if len(unreplaced_placeholders) > 0:
        print(f"\n⚠️  {len(unreplaced_placeholders)} placeholder(s) remain in code (assets not exported from Figma).")
        print(f"    These assets could not be exported from Figma. In most cases, these are non-visible assets. Hence, you may simply remove the relevant <img> elements from the code.")
        print(f"    If the user asks, politely request the user to provide these assets.")
        print(f"    Unreplaced placeholders:")
        for url in sorted(unreplaced_placeholders):
            node_id = url.replace("https://placehold.com/", "")
            print(f"    - {node_id}")
    
    if found_but_not_replaced > 0:
        print(f"\n💡 Note: {found_but_not_replaced} asset(s) are available but not currently used in the code.")
        print(f"    These assets are ready to use if needed:")
        for url, public_path in url_to_asset.items():
            if url not in replaced_urls:
                # Extract node ID from URL
                node_id = url.replace("https://placehold.com/", "")
                print(f"    - {node_id} → {public_path}")
    
    if len(unreplaced_placeholders) == 0 and found_but_not_replaced == 0:
        print(f"\n✅ All assets processed successfully!")

if __name__ == "__main__":
    main()
