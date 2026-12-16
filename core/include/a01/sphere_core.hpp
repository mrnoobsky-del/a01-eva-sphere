#pragma once
#include <cstddef>
#include <cstdint>
#include <optional>
#include <string>
#include <string_view>
#include <vector>
namespace a01 {
enum class EvidenceLevel { proposed, simulated, observed, verified };
enum class ViewMode { overview, exterior, interior, section, walk };
struct RoomModule { std::string id; std::uint8_t level{}; std::uint8_t module{}; std::string function; EvidenceLevel evidence{EvidenceLevel::proposed}; };
struct SensorReading { std::string sensor_id; double value{}; std::string unit; EvidenceLevel evidence{EvidenceLevel::simulated}; std::string source; };
struct CoreSnapshot { std::string version; ViewMode view_mode{ViewMode::overview}; std::size_t module_count{}; std::size_t sensor_count{}; std::string telemetry_state{"not_connected"}; };
struct CommandResult { bool accepted{}; std::string message; };
class SphereCore {
public:
 static constexpr std::size_t level_count=5, modules_per_level=12, conceptual_module_count=level_count*modules_per_level;
 SphereCore();
 [[nodiscard]] const std::vector<RoomModule>& modules() const noexcept;
 [[nodiscard]] std::optional<RoomModule> find_module(std::string_view id) const;
 [[nodiscard]] const std::vector<SensorReading>& sensor_readings() const noexcept;
 [[nodiscard]] CoreSnapshot snapshot() const;
 [[nodiscard]] CommandResult set_view_mode(std::string_view mode);
 [[nodiscard]] CommandResult ingest_sensor(SensorReading reading);
 [[nodiscard]] CommandResult dispatch(std::string_view command);
 [[nodiscard]] static std::string_view evidence_name(EvidenceLevel level) noexcept;
 [[nodiscard]] static std::string_view view_mode_name(ViewMode mode) noexcept;
private:
 std::vector<RoomModule> modules_;
 std::vector<SensorReading> sensor_readings_;
 ViewMode view_mode_{ViewMode::overview};
};
} // namespace a01
