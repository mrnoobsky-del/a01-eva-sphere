#include "a01/sphere_core.hpp"
#include <algorithm>
#include <cmath>
#include <utility>
namespace a01 { namespace {
std::string module_function(std::uint8_t module) {
 switch ((module-1U)%6U) {
  case 0U:return "community"; case 1U:return "living"; case 2U:return "food_and_care";
  case 3U:return "services"; case 4U:return "engineering"; default:return "circulation";
 }
}
std::optional<ViewMode> parse_view_mode(std::string_view mode) {
 if(mode=="overview")return ViewMode::overview; if(mode=="exterior")return ViewMode::exterior;
 if(mode=="interior")return ViewMode::interior; if(mode=="section")return ViewMode::section;
 if(mode=="walk")return ViewMode::walk; return std::nullopt;
}
} // namespace
SphereCore::SphereCore() {
 modules_.reserve(conceptual_module_count);
 for(std::uint8_t level=0;level<level_count;++level) for(std::uint8_t module=1;module<=modules_per_level;++module) {
  const auto l=static_cast<unsigned int>(level), m=static_cast<unsigned int>(module);
  const auto id="A01-L"+(l<10U?std::string("0"):std::string())+std::to_string(l)+"-M"+(m<10U?std::string("0"):std::string())+std::to_string(m);
  modules_.push_back(RoomModule{id,level,module,module_function(module),EvidenceLevel::proposed});
 }
}
const std::vector<RoomModule>& SphereCore::modules() const noexcept{return modules_;}
std::optional<RoomModule> SphereCore::find_module(std::string_view id) const {
 const auto it=std::find_if(modules_.begin(),modules_.end(),[id](const RoomModule& x){return x.id==id;});
 if(it==modules_.end())return std::nullopt; return *it;
}
const std::vector<SensorReading>& SphereCore::sensor_readings() const noexcept{return sensor_readings_;}
CoreSnapshot SphereCore::snapshot() const {
 return {"0.1.0",view_mode_,modules_.size(),sensor_readings_.size(),sensor_readings_.empty()?"not_connected":"demo_or_external_data"};
}
CommandResult SphereCore::set_view_mode(std::string_view mode) {
 const auto parsed=parse_view_mode(mode);
 if(!parsed)return {false,"Unsupported view mode. Use overview, exterior, interior, section or walk."};
 view_mode_=*parsed; return {true,"View mode set to "+std::string(view_mode_name(view_mode_))+"."};
}
CommandResult SphereCore::ingest_sensor(SensorReading reading) {
 if(reading.sensor_id.empty()||reading.unit.empty()||reading.source.empty())return {false,"Sensor ID, unit and source are required."};
 if(!std::isfinite(reading.value))return {false,"Sensor value must be finite."};
 const auto it=std::find_if(sensor_readings_.begin(),sensor_readings_.end(),[&reading](const SensorReading& x){return x.sensor_id==reading.sensor_id;});
 if(it==sensor_readings_.end())sensor_readings_.push_back(std::move(reading)); else *it=std::move(reading);
 return {true,"Sensor reading accepted; no safety classification was inferred."};
}
CommandResult SphereCore::dispatch(std::string_view command) {
 constexpr std::string_view prefix{"view:"};
 if(command.starts_with(prefix))return set_view_mode(command.substr(prefix.size()));
 if(command=="help")return {true,"Commands: help, status, modules, view:overview|exterior|interior|section|walk."};
 if(command=="status"){const auto s=snapshot();return {true,"A-01 core "+s.version+" | modules="+std::to_string(s.module_count)+" | sensors="+std::to_string(s.sensor_count)+" | view="+std::string(view_mode_name(s.view_mode))+" | telemetry="+s.telemetry_state};}
 if(command=="modules")return {true,"Conceptual module registry contains "+std::to_string(modules_.size())+" entries across five levels."};
 return {false,"Unknown command. Use help."};
}
std::string_view SphereCore::evidence_name(EvidenceLevel x) noexcept {
 switch(x){case EvidenceLevel::proposed:return "proposed";case EvidenceLevel::simulated:return "simulated";case EvidenceLevel::observed:return "observed";case EvidenceLevel::verified:return "verified";} return "proposed";
}
std::string_view SphereCore::view_mode_name(ViewMode x) noexcept {
 switch(x){case ViewMode::overview:return "overview";case ViewMode::exterior:return "exterior";case ViewMode::interior:return "interior";case ViewMode::section:return "section";case ViewMode::walk:return "walk";} return "overview";
}
} // namespace a01
