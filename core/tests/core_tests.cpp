#include "a01/sphere_core.hpp"
#include <cassert>
#include <limits>
int main(){
 a01::SphereCore core;
 assert(core.modules().size()==60U);
 assert(core.find_module("A01-L00-M01").has_value());
 assert(core.find_module("A01-L04-M12").has_value());
 assert(!core.find_module("A01-L05-M01").has_value());
 assert(core.set_view_mode("section").accepted);
 assert(core.snapshot().view_mode==a01::ViewMode::section);
 assert(!core.set_view_mode("cinematic").accepted);
 assert(core.ingest_sensor({"EMS-DEMO-001",21.5,"C",a01::EvidenceLevel::simulated,"local-demo"}).accepted);
 assert(core.sensor_readings().size()==1U);
 assert(core.ingest_sensor({"EMS-DEMO-001",22.0,"C",a01::EvidenceLevel::simulated,"local-demo"}).accepted);
 assert(core.sensor_readings().size()==1U && core.sensor_readings().front().value==22.0);
 assert(!core.ingest_sensor({"EMS-DEMO-002",std::numeric_limits<double>::quiet_NaN(),"ppm",a01::EvidenceLevel::simulated,"test"}).accepted);
 assert(core.dispatch("help").accepted && core.dispatch("status").accepted);
 assert(!core.dispatch("unknown").accepted);
 return 0;
}
