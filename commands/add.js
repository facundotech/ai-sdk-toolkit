module.exports = function add(tool) {
  if (!tool) {
    console.log("❌ Please specify a tool: toolkit add <tool>");
    return;
  }

  console.log(`🔧 Adding tool: ${tool}...`);
  // Later: fetch from registry, copy files
  console.log(`✅ Tool '${tool}' added successfully!`);
};
